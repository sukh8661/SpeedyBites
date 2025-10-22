import CartItem from '../models/CartItem.js';
import FoodItem from '../models/FoodItem.js';

// Get user cart
export const getCart = async (req, res) => {
  try {
    const cartItems = await CartItem.find({ user_id: req.user._id })
      .populate({
        path: 'food_item_id',
        populate: {
          path: 'restaurant_id',
          select: 'name image_url delivery_fee'
        }
      })
      .sort({ created_at: -1 });

    // Transform data to match frontend expectations
    const transformedItems = cartItems.map(item => ({
      ...item.toJSON(),
      food_item: item.food_item_id
    }));

    res.status(200).json({
      success: true,
      data: transformedItems
    });

  } catch (error) {
    console.error('Get cart error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to fetch cart' 
    });
  }
};

// Add item to cart
export const addToCart = async (req, res) => {
  try {
    const { food_item_id, quantity = 1, special_instructions } = req.body;

    // Verify food item exists and is available
    const foodItem = await FoodItem.findById(food_item_id);
    if (!foodItem || !foodItem.is_available) {
      return res.status(404).json({ 
        success: false, 
        message: 'Food item not available' 
      });
    }

    // Check if item already exists in cart
    let cartItem = await CartItem.findOne({ 
      user_id: req.user._id, 
      food_item_id 
    });

    if (cartItem) {
      // Update existing item
      cartItem.quantity += parseInt(quantity);
      if (special_instructions) {
        cartItem.special_instructions = special_instructions;
      }
      await cartItem.save();
    } else {
      // Create new cart item
      cartItem = await CartItem.create({
        user_id: req.user._id,
        food_item_id,
        quantity: parseInt(quantity),
        special_instructions
      });
    }

    // Populate the response
    await cartItem.populate('food_item_id');

    res.status(201).json({
      success: true,
      message: 'Item added to cart',
      data: cartItem
    });

  } catch (error) {
    console.error('Add to cart error:', error);
    
    if (error.code === 11000) {
      return res.status(400).json({ 
        success: false, 
        message: 'Item already in cart' 
      });
    }

    res.status(500).json({ 
      success: false, 
      message: 'Failed to add item to cart',
      error: error.message 
    });
  }
};

// Update cart item
export const updateCartItem = async (req, res) => {
  try {
    const { quantity } = req.body;
    const cartItemId = req.params.id;

    const cartItem = await CartItem.findOneAndUpdate(
      { _id: cartItemId, user_id: req.user._id },
      { quantity: parseInt(quantity) },
      { new: true }
    ).populate('food_item_id');

    if (!cartItem) {
      return res.status(404).json({ 
        success: false, 
        message: 'Cart item not found' 
      });
    }

    res.status(200).json({
      success: true,
      message: 'Cart item updated',
      data: cartItem
    });

  } catch (error) {
    console.error('Update cart item error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to update cart item' 
    });
  }
};

// Remove item from cart
export const removeFromCart = async (req, res) => {
  try {
    const cartItemId = req.params.id;

    const cartItem = await CartItem.findOneAndDelete({ 
      _id: cartItemId, 
      user_id: req.user._id 
    });

    if (!cartItem) {
      return res.status(404).json({ 
        success: false, 
        message: 'Cart item not found' 
      });
    }

    res.status(200).json({
      success: true,
      message: 'Item removed from cart'
    });

  } catch (error) {
    console.error('Remove from cart error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to remove item from cart' 
    });
  }
};

// Clear entire cart
export const clearCart = async (req, res) => {
  try {
    await CartItem.deleteMany({ user_id: req.user._id });

    res.status(200).json({
      success: true,
      message: 'Cart cleared successfully'
    });

  } catch (error) {
    console.error('Clear cart error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to clear cart' 
    });
  }
};
