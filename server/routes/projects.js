import express from 'express';
import mongoose from 'mongoose';
import Project from '../models/Project.js';
import { protect } from '../middleware/auth.js';
import { demoProjects, syncDemoDB } from '../dataStore.js';

const router = express.Router();

// @route   GET /api/projects
router.get('/', protect, async (req, res) => {
  const isDBConnected = mongoose.connection.readyState === 1;

  try {
    if (isDBConnected) {
      const projects = await Project.find({ user: req.user._id }).sort({ createdAt: -1 });
      res.json(projects);
    } else {
      const userProjects = demoProjects.filter(p => p.user === req.user._id);
      res.json(userProjects);
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   POST /api/projects
router.post('/', protect, async (req, res) => {
  const { name, description, status, deadline } = req.body;
  const isDBConnected = mongoose.connection.readyState === 1;

  try {
    if (isDBConnected) {
      const project = await Project.create({
        name, description, status, deadline,
        user: req.user._id
      });
      res.status(201).json(project);
    } else {
      const newProject = {
        _id: `proj_${Date.now()}`,
        name, description, status, deadline,
        user: req.user._id,
        createdAt: new Date()
      };
      demoProjects.push(newProject);
      syncDemoDB();
      res.status(201).json(newProject);
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;

