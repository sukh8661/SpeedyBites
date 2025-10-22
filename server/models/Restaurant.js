import mongoose from 'mongoose';

const restaurantSchema = new mongoose.Schema({
  owner_id: {
    type: mongoose.Schema.ObjectId,
    ref: 'Profile'
  },
  name: {
    type: String,
    required: [true, 'Restaurant name is required'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Description is required']
  },
  image_url: {
    type: String,
    required: [true, 'Restaurant image is required'],
    default: '/images/default-restaurant.jpg'
  },
  phone: {
    type: String,
    required: [true, 'Phone number is required']
  },
  email: {
    type: String,
    required: [true, 'Email is required']
  },
  street_address: {
    type: String,
    required: [true, 'Street address is required']
  },
  city: {
    type: String,
    required: [true, 'City is required']
  },
  state: {
    type: String,
    required: [true, 'State is required']
  },
  postal_code: {
    type: String,
    required: [true, 'Postal code is required']
  },
  country: {
    type: String,
    required: [true, 'Country is required'],
    default: 'USA'
  },
  latitude: {
    type: Number,
    required: [true, 'Latitude is required']
  },
  longitude: {
    type: Number,
    required: [true, 'Longitude is required']
  },
  rating: {
    type: Number,
    default: 0,
    min: [0, 'Rating cannot be negative'],
    max: [5, 'Rating cannot exceed 5']
  },
  total_reviews: {
    type: Number,
    default: 0
  },
  is_active: {
    type: Boolean,
    default: true
  },
  opening_time: {
    type: String,
    required: [true, 'Opening time is required']
  },
  closing_time: {
    type: String,
    required: [true, 'Closing time is required']
  },
  delivery_fee: {
    type: Number,
    required: [true, 'Delivery fee is required'],
    min: [0, 'Delivery fee cannot be negative']
  },
  minimum_order: {
    type: Number,
    required: [true, 'Minimum order amount is required'],
    min: [0, 'Minimum order cannot be negative']
  },
  cuisine_type: {
    type: String,
    required: [true, 'Cuisine type is required']
  }
}, {
  timestamps: { 
    createdAt: 'created_at',
    updatedAt: 'updated_at'
  },
  toJSON: { 
    virtuals: true,
    transform: function(doc, ret) {
      ret.id = ret._id;
      delete ret._id;
      delete ret.__v;
      return ret;
    }
  }
});

export default mongoose.model('Restaurant', restaurantSchema);
