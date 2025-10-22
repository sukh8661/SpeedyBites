import express from 'express';
import Profile from '../models/Profile.js';

const router = express.Router();

// GET all profiles
router.get('/', async (req, res) => {
  const profiles = await Profile.find();
  res.json(profiles);
});

// POST create profile
router.post('/', async (req, res) => {
  const profile = new Profile(req.body);
  const saved = await profile.save();
  res.status(201).json(saved);
});

export default router;
