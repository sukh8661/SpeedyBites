import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Profile from '../models/Profile.js';
import Restaurant from '../models/Restaurant.js';
import Category from '../models/Category.js';
import FoodItem from '../models/FoodItem.js';

dotenv.config();

const seedData = async () => {
  try {
    console.log('🔄 Starting database seeding...');
    
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB for seeding...');

    // Clear existing data completely
    console.log('🗑️ Clearing existing data...');
    await mongoose.connection.db.dropDatabase();
    console.log('✅ Database cleared completely');

    // Create categories with slugs
    console.log('📂 Creating categories...');
    const categories = await Category.insertMany([
      { name: 'Pizza', icon: '🍕', description: 'Wood-fired pizzas and Italian favorites', item_count: 15 },
      { name: 'Burgers', icon: '🍔', description: 'Juicy burgers and sandwiches', item_count: 12 },
      { name: 'Biryani', icon: '🍛', description: 'Aromatic biryanis and rice dishes', item_count: 8 },
      { name: 'North Indian', icon: '🍲', description: 'Rich curries and tandoor specialties', item_count: 20 },
      { name: 'South Indian', icon: '🥞', description: 'Dosas, idlis, and South Indian delights', item_count: 18 },
      { name: 'Chinese', icon: '🥡', description: 'Indo-Chinese fusion dishes', item_count: 14 },
      { name: 'Desserts', icon: '🍰', description: 'Sweet treats and traditional mithai', item_count: 10 },
      { name: 'Street Food', icon: '🌮', description: 'Popular Indian street food', item_count: 16 },
      { name: 'Beverages', icon: '🥤', description: 'Refreshing drinks and lassis', item_count: 8 },
      { name: 'Healthy', icon: '🥗', description: 'Fresh salads and healthy options', item_count: 12 }
    ]);
    console.log(`✅ Created ${categories.length} categories`);

    // Create restaurants
    console.log('🏪 Creating restaurants...');
    const restaurants = await Restaurant.insertMany([
      {
        owner_id: new mongoose.Types.ObjectId(),
        name: 'Punjabi Dhaba',
        description: 'Authentic North Indian cuisine with traditional flavors and generous portions',
        image_url: '/images/punjabi-dhaba.jpg',
        phone: '+919876543210',
        email: 'order@punjabidhaba.com',
        street_address: 'Shop 12, Khan Market',
        city: 'New Delhi',
        state: 'Delhi',
        postal_code: '110003',
        country: 'India',
        latitude: 28.6139,
        longitude: 77.2090,
        rating: 4.5,
        total_reviews: 1245,
        opening_time: '11:00',
        closing_time: '23:00',
        delivery_fee: 40,
        minimum_order: 200,
        cuisine_type: 'North Indian'
      },
      {
        owner_id: new mongoose.Types.ObjectId(),
        name: 'Mumbai Express',
        description: 'Fast street food and Mumbai favorites delivered fresh to your doorstep',
        image_url: '/images/mumbai-express.jpg',
        phone: '+919876543211',
        email: 'hello@mumbaiexpress.com',
        street_address: '45, Commercial Street',
        city: 'Mumbai',
        state: 'Maharashtra',
        postal_code: '400001',
        country: 'India',
        latitude: 19.0760,
        longitude: 72.8777,
        rating: 4.3,
        total_reviews: 856,
        opening_time: '10:00',
        closing_time: '02:00',
        delivery_fee: 35,
        minimum_order: 150,
        cuisine_type: 'Street Food'
      },
      {
        owner_id: new mongoose.Types.ObjectId(),
        name: 'South Spice Kitchen',
        description: 'Traditional South Indian dishes with authentic spices and fresh ingredients',
        image_url: '/images/south-spice.jpg',
        phone: '+919876543212',
        email: 'orders@southspice.com',
        street_address: '78, Brigade Road',
        city: 'Bangalore',
        state: 'Karnataka',
        postal_code: '560001',
        country: 'India',
        latitude: 12.9716,
        longitude: 77.5946,
        rating: 4.7,
        total_reviews: 2134,
        opening_time: '08:00',
        closing_time: '22:30',
        delivery_fee: 45,
        minimum_order: 180,
        cuisine_type: 'South Indian'
      }
    ]);
    console.log(`✅ Created ${restaurants.length} restaurants`);

    // Create food items
    console.log('🍽️ Creating food items...');
    const foodItems = await FoodItem.insertMany([
      // Punjabi Dhaba items
      {
        restaurant_id: restaurants[0]._id,
        category_id: categories[3]._id, // North Indian
        name: 'Butter Chicken',
        description: 'Tender chicken pieces in creamy tomato-based curry with aromatic spices',
        image_url: '/images/butter-chicken.jpg',
        price: 320,
        preparation_time: 25,
        rating: 4.6,
        total_reviews: 456,
        calories: 380,
        ingredients: ['Chicken', 'Tomatoes', 'Cream', 'Butter', 'Garam masala', 'Onions']
      },
      {
        restaurant_id: restaurants[0]._id,
        category_id: categories[3]._id, // North Indian
        name: 'Dal Makhani',
        description: 'Rich and creamy black lentils slow-cooked with butter and cream',
        image_url: '/images/dal-makhani.jpg',
        price: 280,
        is_vegetarian: true,
        preparation_time: 20,
        rating: 4.5,
        total_reviews: 234,
        calories: 320,
        ingredients: ['Black lentils', 'Kidney beans', 'Cream', 'Butter', 'Spices']
      },
      {
        restaurant_id: restaurants[1]._id,
        category_id: categories[7]._id, // Street Food
        name: 'Vada Pav',
        description: 'Mumbai\'s favorite street food - spiced potato dumpling in a bun',
        image_url: '/images/vada-pav.jpg',
        price: 35,
        is_vegetarian: true,
        preparation_time: 10,
        rating: 4.4,
        total_reviews: 567,
        calories: 250,
        ingredients: ['Potato', 'Pav bread', 'Chickpea flour', 'Green chili', 'Garlic chutney']
      },
      {
        restaurant_id: restaurants[2]._id,
        category_id: categories[4]._id, // South Indian
        name: 'Masala Dosa',
        description: 'Crispy rice and lentil crepe filled with spiced potato mixture',
        image_url: '/images/masala-dosa.jpg',
        price: 150,
        is_vegetarian: true,
        preparation_time: 12,
        rating: 4.7,
        total_reviews: 1234,
        calories: 280,
        ingredients: ['Rice', 'Urad dal', 'Potato', 'Onions', 'Mustard seeds', 'Curry leaves']
      },
      {
        restaurant_id: restaurants[0]._id,
        category_id: categories[0]._id, // Pizza
        name: 'Margherita Pizza',
        description: 'Classic pizza with tomato sauce, mozzarella cheese, and fresh basil',
        image_url: '/images/margherita-pizza.jpg',
        price: 299,
        is_vegetarian: true,
        preparation_time: 20,
        rating: 4.6,
        total_reviews: 234,
        calories: 280,
        ingredients: ['Tomato sauce', 'Mozzarella', 'Basil', 'Olive oil']
      }
    ]);
    console.log(`✅ Created ${foodItems.length} food items`);

    // Verify final counts
    const finalCounts = await Promise.all([
      Category.countDocuments(),
      Restaurant.countDocuments(),
      FoodItem.countDocuments()
    ]);

    console.log('🎉 Database seeding completed successfully!');
    console.log('📊 Final counts:', {
      categories: finalCounts[0],
      restaurants: finalCounts[1],
      foodItems: finalCounts[2]
    });

    process.exit(0);
    
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
};

seedData();
