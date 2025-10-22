import mongoose from 'mongoose';

const cartItemSchema = new mongoose.Schema({
  user_id: {
    type: mongoose.Schema.ObjectId,
    ref: 'Profile',
    required: [true, 'User is required']
  },
  food_item_id: {
    type: mongoose.Schema.ObjectId,
    ref: 'FoodItem',
    required: [true, 'Food item is required']
  },
  quantity: {
    type: Number,
    required: [true, 'Quantity is required'],
    min: [1, 'Quantity must be at least 1']
  },
  special_instructions: {
    type: String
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

export default mongoose.model('CartItem', cartItemSchema);
