import mongoose from 'mongoose';
import FoodItem from '../models/FoodItem.js';
import dotenv from 'dotenv';

dotenv.config();

const debugFoodItems = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');
    
    // Check all collections
    const collections = await mongoose.connection.db.listCollections().toArray();
    console.log('All collections:', collections.map(c => c.name));
    
    // Check food items specifically
    const foodItemsCount = await FoodItem.countDocuments();
    console.log('Food items count:', foodItemsCount);
    
    if (foodItemsCount > 0) {
      const sampleItems = await FoodItem.find().limit(3);
      console.log('Sample food items:');
      sampleItems.forEach(item => {
        console.log(`- ${item.name}: ₹${item.price}`);
      });
    }
    
    // Check what the API route would return
    const apiResult = await FoodItem.find()
      .populate('restaurant_id', 'name cuisine_type')
      .populate('category_id', 'name icon');
    
    console.log('API would return:', apiResult.length, 'items');
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
};

debugFoodItems();
