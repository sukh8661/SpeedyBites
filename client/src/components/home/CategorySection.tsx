import React from 'react';
import { motion } from 'framer-motion';

interface Category {
  _id?: string;
  id?: string;
  name: string;
  image?: string;
  icon?: string;
  description?: string;
}

interface CategorySectionProps {
  categories: Category[];
  selectedCategory: string;
  onCategoryClick: (categoryId: string) => void;
}

export const CategorySection: React.FC<CategorySectionProps> = ({
  categories,
  selectedCategory,
  onCategoryClick,
}) => {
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

  // Default categories with emojis if none provided
  const defaultCategories = [
    { id: 'all', name: 'All', icon: '🍽️' },
    { id: 'pizza', name: 'Pizza', icon: '🍕' },
    { id: 'burger', name: 'Burger', icon: '🍔' },
    { id: 'indian', name: 'Indian', icon: '🍛' },
    { id: 'chinese', name: 'Chinese', icon: '🍜' },
    { id: 'dessert', name: 'Dessert', icon: '🍰' },
    { id: 'drinks', name: 'Drinks', icon: '🥤' },
    { id: 'healthy', name: 'Healthy', icon: '🥗' },
  ];

  const categoriesToShow = categories?.length > 0 
    ? [{ _id: 'all', name: 'All', icon: '🍽️' }, ...categories]
    : defaultCategories;

  return (
    <section className="py-8 md:py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 md:mb-12"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            🍽️ Browse Categories
          </h2>
          <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
            Discover your favorite food categories
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-3 md:gap-4 lg:gap-6"
        >
          {categoriesToShow.map((category, index) => {
            const categoryId = category._id || category.id || 'all';
            const isSelected = selectedCategory === categoryId;
            
            return (
              <motion.button
                key={categoryId}
                variants={itemVariants}
                onClick={() => onCategoryClick(categoryId)}
                className={`group relative p-4 md:p-6 rounded-2xl md:rounded-3xl transition-all duration-300 hover:scale-105 active:scale-95 ${
                  isSelected
                    ? 'bg-gradient-to-br from-orange-500 to-red-600 text-white shadow-xl'
                    : 'bg-white hover:bg-orange-50 text-gray-700 hover:text-orange-600 shadow-lg hover:shadow-xl border border-gray-100 hover:border-orange-200'
                }`}
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.95 }}
              >
                {/* Category Icon/Image */}
                <div className="flex flex-col items-center space-y-2 md:space-y-3">
                  {category.image ? (
                    <div className={`w-10 h-10 md:w-12 md:h-12 lg:w-16 lg:h-16 rounded-xl overflow-hidden ${
                      isSelected ? 'ring-2 ring-white/50' : ''
                    }`}>
                      <img
                        src={category.image}
                        alt={category.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                          e.currentTarget.parentElement!.innerHTML = 
                            `<div class="w-full h-full flex items-center justify-center text-2xl md:text-3xl lg:text-4xl">${category.icon || '🍽️'}</div>`;
                        }}
                      />
                    </div>
                  ) : (
                    <div className={`text-3xl md:text-4xl lg:text-5xl group-hover:scale-110 transition-transform duration-300 ${
                      isSelected ? 'drop-shadow-lg' : ''
                    }`}>
                      {category.icon || '🍽️'}
                    </div>
                  )}
                  
                  {/* Category Name */}
                  <span className={`text-xs md:text-sm lg:text-base font-semibold text-center leading-tight ${
                    isSelected ? 'text-white' : 'group-hover:text-orange-600'
                  }`}>
                    {category.name}
                  </span>

                  {/* Description (if available) */}
                  {category.description && (
                    <span className={`text-xs text-center leading-tight hidden lg:block ${
                      isSelected ? 'text-white/80' : 'text-gray-500'
                    }`}>
                      {category.description.length > 30 
                        ? `${category.description.substring(0, 30)}...`
                        : category.description
                      }
                    </span>
                  )}
                </div>

                {/* Selected Indicator */}
                {isSelected && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-2 -right-2 w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-lg"
                  >
                    <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                  </motion.div>
                )}

                {/* Hover Effect Background */}
                <div className={`absolute inset-0 rounded-2xl md:rounded-3xl opacity-0 group-hover:opacity-10 transition-opacity duration-300 ${
                  isSelected ? '' : 'bg-gradient-to-br from-orange-400 to-red-500'
                }`}></div>
              </motion.button>
            );
          })}
        </motion.div>

        {/* Show Selected Category Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: selectedCategory && selectedCategory !== 'all' ? 1 : 0 }}
          className="mt-8 text-center"
        >
          {selectedCategory && selectedCategory !== 'all' && (
            <div className="inline-flex items-center space-x-2 px-6 py-3 bg-orange-100 text-orange-800 rounded-full">
              <span className="text-sm font-medium">
                Showing items from: <strong>
                  {categoriesToShow.find(cat => (cat._id || cat.id) === selectedCategory)?.name || 'Selected Category'}
                </strong>
              </span>
              <button
                onClick={() => onCategoryClick('all')}
                className="ml-2 text-orange-600 hover:text-orange-800 font-medium text-sm underline"
              >
                Clear Filter
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
};
