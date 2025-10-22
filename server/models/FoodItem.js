import mongoose from 'mongoose';

const foodItemSchema = new mongoose.Schema({
  restaurant_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Restaurant',
    required: true
  },
  category_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category', 
    required: true
  },
  name: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  image_url: String,
  is_vegetarian: {
    type: Boolean,
    default: false
  },
  is_vegan: {
    type: Boolean,
    default: false
  },
  preparation_time: Number,
  rating: Number,
  total_reviews: {
    type: Number,
    default: 0
  },
  calories: Number,
  ingredients: [String]
}, {
  timestamps: true
});

export default mongoose.model('FoodItem', foodItemSchema);
