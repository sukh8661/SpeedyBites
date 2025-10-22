import FoodItem from '../models/FoodItem.js';

// Get all food items
export const getFoodItems = async (req, res) => {
  try {
    const { restaurant_id, category_id } = req.query;

    const query = { is_available: true };
    
    if (restaurant_id) query.restaurant_id = restaurant_id;
    if (category_id) query.category_id = category_id;

    const foodItems = await FoodItem.find(query)
      .populate('restaurant_id', 'name image_url rating delivery_fee')
      .populate('category_id', 'name icon')
      .sort({ rating: -1 })
      .limit(50);

    res.status(200).json({
      success: true,
      data: foodItems
    });

  } catch (error) {
    console.error('Get food items error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to fetch food items' 
    });
  }
};

// Search food items
export const searchFoodItems = async (req, res) => {
  try {
    const { q } = req.query;

    let query = { is_available: true };

    if (q) {
      query.$or = [
        { name: new RegExp(q, 'i') },
        { description: new RegExp(q, 'i') }
      ];
    }

    const foodItems = await FoodItem.find(query)
      .populate('restaurant_id', 'name image_url rating delivery_fee')
      .populate('category_id', 'name icon')
      .sort({ rating: -1 })
      .limit(50);

    res.status(200).json({
      success: true,
      data: foodItems
    });

  } catch (error) {
    console.error('Search food items error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Search failed' 
    });
  }
};
