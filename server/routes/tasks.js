import express from 'express';
import mongoose from 'mongoose';
import Task from '../models/Task.js';
import { protect } from '../middleware/auth.js';
import { demoTasks, syncDemoDB } from '../dataStore.js';

const router = express.Router();

// @route   GET /api/tasks
router.get('/', protect, async (req, res) => {
  const isDBConnected = mongoose.connection.readyState === 1;
  
  try {
    if (isDBConnected) {
      const tasks = await Task.find({ user: req.user._id }).sort({ createdAt: -1 });
      return res.json(tasks);
    } else {
      const userTasks = demoTasks.filter(t => t.user === req.user._id);
      return res.json(userTasks);
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   POST /api/tasks
router.post('/', protect, async (req, res) => {
  const { title, description, status, priority, dueDate, category, project } = req.body;
  const isDBConnected = mongoose.connection.readyState === 1;

  try {
    if (isDBConnected) {
      const task = await Task.create({
        title, description, status, priority, dueDate, category, project,
        user: req.user._id
      });
      res.status(201).json(task);
    } else {
      const newTask = {
        _id: `task_${Date.now()}`,
        title, description, status, priority, dueDate, category, project,
        user: req.user._id,
        createdAt: new Date()
      };
      demoTasks.push(newTask);
      syncDemoDB();
      res.status(201).json(newTask);
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   PUT /api/tasks/:id
router.put('/:id', protect, async (req, res) => {
  const isDBConnected = mongoose.connection.readyState === 1;

  try {
    if (isDBConnected) {
      const task = await Task.findById(req.params.id);
      if (!task) return res.status(404).json({ message: 'Task not found' });
      if (task.user.toString() !== req.user._id.toString()) {
        return res.status(401).json({ message: 'Not authorized' });
      }

      const updatedTask = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });
      res.json(updatedTask);
    } else {
      const taskIndex = demoTasks.findIndex(t => t._id === req.params.id);
      if (taskIndex === -1) return res.status(404).json({ message: 'Task not found' });
      if (demoTasks[taskIndex].user !== req.user._id) {
        return res.status(401).json({ message: 'Not authorized' });
      }

      demoTasks[taskIndex] = { ...demoTasks[taskIndex], ...req.body };
      syncDemoDB();
      res.json(demoTasks[taskIndex]);
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   DELETE /api/tasks/:id
router.delete('/:id', protect, async (req, res) => {
  const isDBConnected = mongoose.connection.readyState === 1;

  try {
    if (isDBConnected) {
      const task = await Task.findById(req.params.id);
      if (!task) return res.status(404).json({ message: 'Task not found' });
      if (task.user.toString() !== req.user._id.toString()) {
        return res.status(401).json({ message: 'Not authorized' });
      }

      await task.deleteOne();
      res.json({ message: 'Task removed' });
    } else {
      const taskIndex = demoTasks.findIndex(t => t._id === req.params.id);
      if (taskIndex === -1) return res.status(404).json({ message: 'Task not found' });
      if (demoTasks[taskIndex].user !== req.user._id) {
        return res.status(401).json({ message: 'Not authorized' });
      }

      demoTasks.splice(taskIndex, 1);
      syncDemoDB();
      res.json({ message: 'Task removed' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;

