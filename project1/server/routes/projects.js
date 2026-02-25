import express from 'express';
import Project from '../models/Project.js';
import User from '../models/User.js';

const router = express.Router();

// Create project
router.post('/', async (req, res) => {
  try {
    const { title, description, studentId, studentName, category, startDate, technologies, githubLink, liveLink } = req.body;

    const project = new Project({
      title,
      description,
      studentId,
      studentName,
      category,
      startDate,
      technologies,
      githubLink,
      liveLink,
      status: 'In Progress'
    });

    await project.save();

    // Update student's project count
    await User.findByIdAndUpdate(studentId, { $inc: { projects: 1 } });

    res.status(201).json(project);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get all projects
router.get('/', async (req, res) => {
  try {
    const projects = await Project.find().populate('studentId', 'name email');
    res.json(projects);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get projects by student
router.get('/student/:studentId', async (req, res) => {
  try {
    const projects = await Project.find({ studentId: req.params.studentId });
    res.json(projects);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get project by ID
router.get('/:id', async (req, res) => {
  try {
    const project = await Project.findById(req.params.id).populate('studentId', 'name email');
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }
    res.json(project);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update project
router.put('/:id', async (req, res) => {
  try {
    const { title, description, progress, status, technologies, githubLink, liveLink } = req.body;

    const project = await Project.findByIdAndUpdate(
      req.params.id,
      { title, description, progress, status, technologies, githubLink, liveLink },
      { new: true }
    );

    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    res.json(project);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Upload files to project
router.post('/:id/upload', async (req, res) => {
  try {
    const { files } = req.body;

    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    if (files && Array.isArray(files)) {
      project.files.push(...files);
      await project.save();
    }

    res.json(project);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Grade project
router.put('/:id/grade', async (req, res) => {
  try {
    const { grade, feedback } = req.body;

    const project = await Project.findByIdAndUpdate(
      req.params.id,
      { grade, feedback, status: 'Graded' },
      { new: true }
    );

    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    res.json(project);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete project
router.delete('/:id', async (req, res) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    // Update student's project count
    await User.findByIdAndUpdate(project.studentId, { $inc: { projects: -1 } });

    res.json({ message: 'Project deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get graded projects
router.get('/status/graded', async (req, res) => {
  try {
    const projects = await Project.find({ status: 'Graded' });
    res.json(projects);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get pending projects
router.get('/status/pending', async (req, res) => {
  try {
    const projects = await Project.find({ status: { $in: ['In Progress', 'Pending Review'] } });
    res.json(projects);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
