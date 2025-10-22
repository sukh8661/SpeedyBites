import React from 'react';
import { Star, Plus, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

interface FoodItem {
  _id?: string;
  id?: string;
  name: string;
  description: string;
  price: number;
  image: string;
  restaurant_name?: string;
  rating?: number;
  category?: string;
}

interface FeaturedFoodProps {
  items: FoodItem[];
  onAddToCart: (itemId: string, quantity?: number) => void;
}

export const FeaturedFood: React.FC<FeaturedFoodProps> = ({ items, onAddToCart }) => {
  if (!items || items.length === 0) {
    return null;
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section className="w-screen bg-[#FFFAF2] pb-8 md:pb-16 relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw]">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 md:mb-12"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            🍛 Featured Food Items
          </h2>
          <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
            Handpicked delicious items from top-rated restaurants
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6"
        >
          {items.slice(0, 8).map((item, index) => (
            <motion.div
              key={item._id || item.id || index}
              variants={itemVariants}
              className="group bg-white rounded-2xl md:rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-orange-200"
            >
              {/* Image Container */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  onError={(e) => {
                    e.currentTarget.src = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop";
                  }}
                />
                
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Heart icon */}
                <button className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110">
                  <Heart size={16} className="text-gray-600 hover:text-red-500" />
                </button>

                {/* Rating Badge */}
                {item.rating && (
                  <div className="absolute top-3 left-3 flex items-center space-x-1 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                    <Star size={12} className="fill-current" />
                    <span>{item.rating}</span>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-4 md:p-6">
                <div className="mb-3">
                  <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-1 group-hover:text-orange-600 transition-colors duration-200 line-clamp-1">
                    {item.name}
                  </h3>
                  {item.restaurant_name && (
                    <p className="text-xs md:text-sm text-gray-500 mb-2">
                      by {item.restaurant_name}
                    </p>
                  )}
                  <p className="text-sm text-gray-600 line-clamp-2">
                    {item.description}
                  </p>
                </div>

                {/* Price and Add Button */}
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xl md:text-2xl font-bold text-orange-600">
                      ₹{item.price}
                    </span>
                    {item.category && (
                      <p className="text-xs text-gray-500 mt-1">
                        {item.category}
                      </p>
                    )}
                  </div>
                  
                  <button
                    onClick={() => onAddToCart(item._id || item.id || '', 1)}
                    className="bg-orange-600 hover:bg-orange-700 text-white p-3 rounded-xl transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl group"
                  >
                    <Plus size={18} className="group-hover:rotate-90 transition-transform duration-200" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View More Button */}
        {items.length > 8 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-center mt-8 md:mt-12"
          >
            <button className="bg-gradient-to-r from-orange-600 to-red-600 text-white px-8 py-4 rounded-2xl font-semibold hover:from-orange-700 hover:to-red-700 transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105">
              View All Items →
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
};
