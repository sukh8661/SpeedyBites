import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  user_id: {
    type: mongoose.Schema.ObjectId,
    ref: 'Profile',
    required: [true, 'User is required']
  },
  restaurant_id: {
    type: mongoose.Schema.ObjectId,
    ref: 'Restaurant',
    required: [true, 'Restaurant is required']
  },
  order_number: {
    type: String,
    unique: true,
    required: [true, 'Order number is required']
  },
  status: {
    type: String,
    enum: {
      values: ['pending', 'confirmed', 'preparing', 'ready', 'picked_up', 'delivered', 'cancelled'],
      message: 'Invalid order status'
    },
    default: 'pending'
  },
  delivery_address: {
    street_address: String,
    city: String,
    state: String,
    postal_code: String,
    country: String,
    latitude: Number,
    longitude: Number
  },
  items: [{
    food_item_id: {
      type: mongoose.Schema.ObjectId,
      ref: 'FoodItem',
      required: true
    },
    name: String,
    price: Number,
    quantity: Number,
    special_instructions: String
  }],
  subtotal: {
    type: Number,
    required: [true, 'Subtotal is required'],
    min: [0, 'Subtotal cannot be negative']
  },
  delivery_fee: {
    type: Number,
    required: [true, 'Delivery fee is required'],
    min: [0, 'Delivery fee cannot be negative']
  },
  tax: {
    type: Number,
    default: 0,
    min: [0, 'Tax cannot be negative']
  },
  total: {
    type: Number,
    required: [true, 'Total is required'],
    min: [0, 'Total cannot be negative']
  },
  payment_method: {
    type: String,
    required: [true, 'Payment method is required'],
    enum: ['card', 'upi', 'cash', 'wallet']
  },
  payment_status: {
    type: String,
    enum: {
      values: ['pending', 'processing', 'succeeded', 'failed', 'refunded'],
      message: 'Invalid payment status'
    },
    default: 'pending'
  },
  payment_intent_id: String,
  special_instructions: {
    type: String,
    maxlength: [300, 'Special instructions cannot exceed 300 characters']
  },
  estimated_delivery: Date,
  delivered_at: Date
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

// Generate order number before saving
orderSchema.pre('save', function(next) {
  if (!this.order_number) {
    this.order_number = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
  }
  next();
});

export default mongoose.model('Order', orderSchema);
