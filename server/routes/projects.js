import express from 'express';
import { Project } from '../db.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// @route   GET /api/projects
router.get('/', protect, async (req, res) => {
  try {
    const projects = await Project.find({ ownerId: req.user._id }).sort({ createdAt: -1 });
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   POST /api/projects
router.post('/', protect, async (req, res) => {
  const { name, description, status } = req.body;

  try {
    const project = await Project.create({
      name, 
      description, 
      status,
      ownerId: req.user._id
    });
    res.status(201).json(project);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
