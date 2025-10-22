import { useCart } from '../../contexts/CartContext';
import { X, Plus, Minus, ShoppingBag, Trash2, Clock } from 'lucide-react';
import { formatPrice } from '../../utils/currency';

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onCheckout: () => void;
}

export function CartSidebar({ isOpen, onClose, onCheckout }: CartSidebarProps) {
  const { cartItems, updateCartItem, removeFromCart, cartTotal, cartCount } = useCart();

  if (!isOpen) return null;

  // Convert prices to INR (assuming your cartTotal and prices are in USD)
  const conversionRate = 83; // 1 USD = 83 INR
  const deliveryFee = 40; // ₹40 delivery fee
  const taxRate = 0.18; // 18% GST in India

  const subtotalINR = cartTotal * conversionRate;
  const taxINR = subtotalINR * taxRate;
  const totalINR = subtotalINR + deliveryFee + taxINR;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Sidebar */}
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl z-50 flex flex-col transform transition-transform duration-300">
        {/* Header */}
        <div className="p-6 border-b border-gray-200 bg-orange-50">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-orange-600 rounded-full">
                <ShoppingBag className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">Your Cart</h2>
                <p className="text-sm text-gray-600">{cartCount} items</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-orange-100 rounded-full transition-colors duration-200"
            >
              <X className="w-6 h-6 text-gray-600" />
            </button>
          </div>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto">
          {cartItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center px-6">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6">
                <ShoppingBag className="w-12 h-12 text-gray-300" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Your cart is empty</h3>
              <p className="text-gray-500 mb-6">Add items to get started with your order</p>
              <button
                onClick={onClose}
                className="bg-orange-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-orange-700 transition-colors duration-200"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="p-4 space-y-4">
              {cartItems.map((item, index) => (
                <div
                  key={item.id}
                  className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-200"
                  style={{
                    animationDelay: `${index * 0.1}s`,
                  }}
                >
                  <div className="flex items-start space-x-4">
                    {/* Item Image */}
                    <div className="relative">
                      <img
                        src={item.food_item.image_url || 'https://images.pexels.com/photos/1639562/pexels-photo-1639562.jpeg?auto=compress&cs=tinysrgb&w=200'}
                        alt={item.food_item.name}
                        className="w-20 h-20 rounded-lg object-cover"
                        onError={(e) => {
                          e.currentTarget.src = '/images/default-food.jpg';
                        }}
                      />
                      <div className="absolute -top-2 -right-2 bg-orange-600 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
                        {item.quantity}
                      </div>
                    </div>

                    {/* Item Details */}
                    <div className="flex-1 space-y-2">
                      <div>
                        <h3 className="font-semibold text-gray-900 line-clamp-1">
                          {item.food_item.name}
                        </h3>
                        <p className="text-sm text-gray-500">
                          {formatPrice(parseFloat(item.food_item.price) * conversionRate)} each
                        </p>
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2 bg-gray-50 rounded-lg p-1">
                          <button
                            onClick={() => updateCartItem(item.id, Math.max(0, item.quantity - 1))}
                            className="p-1 bg-white border border-gray-200 rounded-md hover:bg-gray-50 transition-colors duration-200"
                            disabled={item.quantity <= 1}
                          >
                            <Minus className="w-4 h-4 text-gray-600" />
                          </button>
                          <span className="font-semibold text-gray-900 w-8 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateCartItem(item.id, item.quantity + 1)}
                            className="p-1 bg-white border border-gray-200 rounded-md hover:bg-gray-50 transition-colors duration-200"
                          >
                            <Plus className="w-4 h-4 text-gray-600" />
                          </button>
                        </div>

                        {/* Remove Button */}
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="flex items-center space-x-1 text-red-600 text-sm font-medium hover:text-red-700 transition-colors duration-200"
                        >
                          <Trash2 className="w-4 h-4" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Special Instructions */}
                  {item.special_instructions && (
                    <div className="mt-3 pt-3 border-t border-gray-100">
                      <p className="text-xs text-gray-600 bg-yellow-50 p-2 rounded-md">
                        <span className="font-semibold">Note:</span> {item.special_instructions}
                      </p>
                    </div>
                  )}

                  {/* Item Total */}
                  <div className="mt-3 pt-3 border-t border-gray-100">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Item Total</span>
                      <span className="font-bold text-orange-600 text-lg">
                        {formatPrice(parseFloat(item.food_item.price) * conversionRate * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Checkout Section */}
        {cartItems.length > 0 && (
          <div className="border-t border-gray-200 bg-gray-50">
            {/* Delivery Info */}
            <div className="p-4 bg-blue-50 border-b border-blue-100">
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-blue-600" />
                <span className="text-sm text-blue-800 font-medium">
                  Delivery in 25-30 minutes
                </span>
              </div>
            </div>

            {/* Price Breakdown */}
            <div className="p-4 space-y-3">
              <div className="flex justify-between text-gray-700">
                <span>Subtotal ({cartCount} items)</span>
                <span className="font-semibold">{formatPrice(subtotalINR)}</span>
              </div>
              
              <div className="flex justify-between text-gray-700">
                <span>Delivery Fee</span>
                <span className="font-semibold">{formatPrice(deliveryFee)}</span>
              </div>
              
              <div className="flex justify-between text-gray-700">
                <span>GST (18%)</span>
                <span className="font-semibold">{formatPrice(taxINR)}</span>
              </div>
              
              <div className="pt-3 border-t border-gray-200 flex justify-between items-center">
                <span className="text-lg font-bold text-gray-900">Total Amount</span>
                <span className="text-xl font-bold text-orange-600">
                  {formatPrice(totalINR)}
                </span>
              </div>
            </div>

            {/* Checkout Button */}
            <div className="p-4">
              <button
                onClick={onCheckout}
                className="w-full py-4 bg-orange-600 text-white font-bold text-lg rounded-xl hover:bg-orange-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95"
              >
                Proceed to Checkout
              </button>
              <p className="text-xs text-gray-500 text-center mt-2">
                Secure payment • Quick delivery • Easy returns
              </p>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
