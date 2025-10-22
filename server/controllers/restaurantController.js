import Restaurant from '../models/Restaurant.js';

// Get all restaurants
export const getRestaurants = async (req, res) => {
  try {
    const restaurants = await Restaurant.find({ is_active: true })
      .sort({ rating: -1, total_reviews: -1 })
      .limit(20);

    res.status(200).json({
      success: true,
      data: restaurants
    });

  } catch (error) {
    console.error('Get restaurants error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to fetch restaurants' 
    });
  }
};

// Search restaurants
export const searchRestaurants = async (req, res) => {
  try {
    const { q } = req.query;

    let query = { is_active: true };

    if (q) {
      query.$or = [
        { name: new RegExp(q, 'i') },
        { description: new RegExp(q, 'i') },
        { cuisine_type: new RegExp(q, 'i') }
      ];
    }

    const restaurants = await Restaurant.find(query)
      .sort({ rating: -1 })
      .limit(20);

    res.status(200).json({
      success: true,
      data: restaurants
    });

  } catch (error) {
    console.error('Search restaurants error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Search failed' 
    });
  }
};
