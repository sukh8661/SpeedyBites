import express from 'express';
import auth from '../middleware/auth.js';

const router = express.Router();

// @route   GET /api/reviews
// @desc    Get reviews
// @access  Public
router.get('/', async (req, res) => {
  try {
    res.status(200).json({
      success: true,
      data: [],
      message: 'Reviews endpoint - coming soon'
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Failed to fetch reviews' 
    });
  }
});

// @route   POST /api/reviews
// @desc    Create review
// @access  Private
router.post('/', auth, async (req, res) => {
  try {
    res.status(201).json({
      success: true,
      message: 'Review creation - coming soon'
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Failed to create review' 
    });
  }
});

export default router;
