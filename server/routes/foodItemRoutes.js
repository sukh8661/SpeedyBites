import express from 'express';
import FoodItem from '../models/FoodItem.js';

const router = express.Router();

// Get all food items
router.get('/', async (req, res) => {
  try {
    console.log('🍽️ Fetching food items...');
    const foodItems = await FoodItem.find()
      .populate('restaurant_id', 'name cuisine_type')
      .populate('category_id', 'name icon')
      .sort({ created_at: -1 });
    
    console.log(`📊 Found ${foodItems.length} food items`);
    res.json({
      success: true,
      data: foodItems
    });
  } catch (error) {
    console.error('❌ Error fetching food items:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get food items by category
router.get('/category/:categoryId', async (req, res) => {
  try {
    const { categoryId } = req.params;
    const foodItems = await FoodItem.find({ category_id: categoryId })
      .populate('restaurant_id', 'name cuisine_type')
      .populate('category_id', 'name icon');
    
    res.json({
      success: true,
      data: foodItems
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get food items by restaurant
router.get('/restaurant/:restaurantId', async (req, res) => {
  try {
    const { restaurantId } = req.params;
    const foodItems = await FoodItem.find({ restaurant_id: restaurantId })
      .populate('restaurant_id', 'name cuisine_type')
      .populate('category_id', 'name icon');
    
    res.json({
      success: true,
      data: foodItems
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

export default router;
