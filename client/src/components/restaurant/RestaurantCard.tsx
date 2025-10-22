import { Restaurant } from '../../types';
import { Star, Clock, DollarSign, MapPin } from 'lucide-react';

interface RestaurantCardProps {
  restaurant: Restaurant;
  onClick: () => void;
}

export function RestaurantCard({ restaurant, onClick }: RestaurantCardProps) {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-xl shadow-md overflow-hidden cursor-pointer hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={restaurant.image_url || 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800'}
          alt={restaurant.name}
          className="w-full h-full object-cover"
        />
        {!restaurant.is_active && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <span className="text-white font-semibold text-lg">Closed</span>
          </div>
        )}
      </div>

      <div className="p-4">
        <h3 className="text-xl font-bold text-gray-800 mb-2">{restaurant.name}</h3>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{restaurant.description}</p>

        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-1">
            <Star className="w-4 h-4 text-yellow-500 fill-current" />
            <span className="font-semibold text-gray-800">{restaurant.rating.toFixed(1)}</span>
            <span className="text-gray-500 text-sm">({restaurant.total_reviews})</span>
          </div>

          <div className="flex items-center space-x-1 text-gray-600">
            <Clock className="w-4 h-4" />
            <span className="text-sm">25-35 min</span>
          </div>
        </div>

        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-1 text-gray-600">
            <DollarSign className="w-4 h-4" />
            <span>Min ${restaurant.minimum_order.toFixed(2)}</span>
          </div>

          <div className="flex items-center space-x-1 text-gray-600">
            <MapPin className="w-4 h-4" />
            <span>{restaurant.city}</span>
          </div>
        </div>

        <div className="mt-3 pt-3 border-t border-gray-200">
          <span className="text-sm text-orange-600 font-medium">
            Delivery: ${restaurant.delivery_fee.toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  );
}
