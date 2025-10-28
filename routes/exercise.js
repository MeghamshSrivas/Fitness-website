const express = require('express');
const router = express.Router();
const Exercise = require('../model/exercise');

// Get all exercises
router.get('/', async (req, res) => {
  const exercises = await Exercise.find().populate('userId');
  res.json(exercises);
});

// Add new exercise
router.post('/', async (req, res) => {
  try {
    const exercise = new Exercise(req.body);
    await exercise.save();
    res.status(201).json(exercise);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Update exercise
router.put('/:id', async (req, res) => {
  try {
    const exercise = await Exercise.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!exercise) {
      return res.status(404).json({ error: 'Exercise not found' });
    }
    res.json(exercise);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Delete exercise
router.delete('/:id', async (req, res) => {
  try {
    console.log('DELETE /exercises/:id - ID:', req.params.id);
    const exercise = await Exercise.findByIdAndDelete(req.params.id);
    console.log('Found exercise to delete:', exercise);
    if (!exercise) {
      console.log('Exercise not found');
      return res.status(404).json({ error: 'Exercise not found' });
    }
    console.log('Exercise deleted successfully');
    res.json({ message: 'Exercise deleted successfully' });
  } catch (err) {
    console.error('Delete exercise error:', err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
