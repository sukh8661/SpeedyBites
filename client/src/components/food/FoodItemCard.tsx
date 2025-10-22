import { useState } from "react";
import { Star, Plus, Minus } from "lucide-react";
import { FoodItem } from "../../types";
import { formatPrice } from "../../utils/currency";

interface FoodItemCardProps {
  foodItem: FoodItem;
  onAddToCart: (quantity: number) => void;
}

export function FoodItemCard({ foodItem, onAddToCart }: FoodItemCardProps) {
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);

  const handleAddToCart = async () => {
    try {
      setIsAdding(true);
      await onAddToCart(quantity);
      console.log(`Added ${quantity} ${foodItem.name} to cart`);
    } catch (error) {
      console.error("Failed to add to cart:", error);
    } finally {
      setIsAdding(false);
    }
  };

  const incrementQuantity = () => {
    setQuantity((prev) => Math.min(prev + 1, 10));
  };

  const decrementQuantity = () => {
    setQuantity((prev) => Math.max(prev - 1, 1));
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <img
        src={foodItem.image_url || "/images/default-food.jpg"}
        alt={foodItem.name}
        className="w-full h-48 object-cover"
        onError={(e) => {
          e.currentTarget.src = "/images/default-food.jpg";
        }}
      />
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-semibold text-lg">{foodItem.name}</h3>
          {foodItem.is_vegetarian && (
            <span className="text-green-600 text-xs bg-green-100 px-2 py-1 rounded">
              VEG
            </span>
          )}
        </div>

        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {foodItem.description}
        </p>

        <div className="flex justify-between items-center mb-4">
          <span className="text-xl font-bold text-orange-600">
            {formatPrice(parseFloat(item.price) * 83)}
          </span>
          <div className="flex items-center">
            <Star className="w-4 h-4 text-yellow-400 fill-current" />
            <span className="ml-1 text-sm text-gray-600">
              {foodItem.rating || 0}
            </span>
            <span className="ml-1 text-xs text-gray-500">
              ({foodItem.total_reviews || 0})
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center border rounded-lg">
            <button
              onClick={decrementQuantity}
              className="p-2 hover:bg-gray-100 transition-colors"
              disabled={quantity <= 1}
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="px-3 py-2 font-medium">{quantity}</span>
            <button
              onClick={incrementQuantity}
              className="p-2 hover:bg-gray-100 transition-colors"
              disabled={quantity >= 10}
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          <button
            onClick={handleAddToCart}
            disabled={isAdding || !foodItem.is_available}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              isAdding || !foodItem.is_available
                ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                : "bg-orange-600 text-white hover:bg-orange-700"
            }`}
          >
            {isAdding ? "Adding..." : "Add to Cart"}
          </button>
        </div>

        {foodItem.preparation_time && (
          <p className="text-xs text-gray-500 mt-2">
            Prep time: {foodItem.preparation_time} mins
          </p>
        )}
      </div>
    </div>
  );
}
