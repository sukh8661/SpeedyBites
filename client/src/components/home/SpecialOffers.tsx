import { useState } from 'react';
import { Tag, Clock, Users, Star } from 'lucide-react';
import { formatPrice } from '../../utils/currency'; 

interface Offer {
  id: string;
  title: string;
  description: string;
  discount: string;
  originalPrice: number;
  discountedPrice: number;
  image: string;
  validUntil: string;
  terms: string;
  category: string;
  isPopular?: boolean;
}

interface SpecialOffersProps {
  onOfferClick?: (offer: Offer) => void;
}

export function SpecialOffers({ onOfferClick }: SpecialOffersProps) {
  const [activeOffer, setActiveOffer] = useState<string | null>(null);

   // Updated Mock data with Indian prices
  const offers: Offer[] = [
    {
      id: '1',
      title: 'Weekend Family Feast',
      description: 'Perfect for family gatherings! 2 Large Pizzas + Garlic Bread + 1.5L Soft Drink',
      discount: '40% OFF',
      originalPrice: 1899, // ₹1899 instead of $45.99
      discountedPrice: 1139, // ₹1139 instead of $27.59
      image: '/images/family-feast.jpg',
      validUntil: '2025-10-15',
      terms: 'Valid on weekends only. Minimum order ₹500.',
      category: 'Family',
      isPopular: true
    },
    {
      id: '2',
      title: 'Lunch Special',
      description: 'Any burger + fries + drink combo at an unbeatable price',
      discount: '25% OFF',
      originalPrice: 599, // ₹599 instead of $18.99
      discountedPrice: 449, // ₹449 instead of $14.24
      image: '/images/lunch-special.jpg',
      validUntil: '2025-10-10',
      terms: 'Valid 11 AM - 3 PM only.',
      category: 'Lunch'
    },
    {
      id: '3',
      title: 'First Order Bonus',
      description: 'New customer? Get massive savings on your first order!',
      discount: '50% OFF',
      originalPrice: 999, // ₹999 instead of $25.00
      discountedPrice: 499, // ₹499 instead of $12.50
      image: '/images/first-order.jpg',
      validUntil: '2025-10-31',
      terms: 'For new customers only. Maximum discount ₹500.',
      category: 'New Customer',
      isPopular: true
    },
    {
      id: '4',
      title: 'Late Night Cravings',
      description: 'Satisfy your midnight hunger with our exclusive late-night deals',
      discount: '30% OFF',
      originalPrice: 799, // ₹799 instead of $22.99
      discountedPrice: 559, // ₹559 instead of $16.09
      image: '/images/late-night.jpg',
      validUntil: '2025-10-20',
      terms: 'Valid 9 PM - 2 AM only.',
      category: 'Night'
    }
  ];

  const handleOfferClick = (offer: Offer) => {
    console.log('Offer clicked:', offer);
    if (onOfferClick) {
      onOfferClick(offer);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="mb-16">
      {/* Enhanced Section Header */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center mb-4">
          
          <h2 className="text-4xl font-bold text-gray-900">Discover Our Special Offers</h2>
        </div>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Don't miss out on these amazing deals! Limited time offers that will make your taste buds dance.
        </p>
        <div className="w-24 h-1 bg-orange-600 mx-auto mt-6 rounded-full"></div>
      </div>

      {/* Offers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {offers.map((offer, index) => (
          <div
            key={offer.id}
            className={`group relative bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer border-2 ${
              activeOffer === offer.id ? 'border-orange-500 bg-orange-50' : 'border-transparent hover:border-orange-300'
            }`}
            onClick={() => {
              setActiveOffer(activeOffer === offer.id ? null : offer.id);
              handleOfferClick(offer);
            }}
            style={{
              animationDelay: `${index * 0.1}s`,
            }}
          >
            {/* Popular Badge */}
            {offer.isPopular && (
              <div className="absolute top-4 left-4 z-20">
                <div className="bg-orange-600 text-white px-3 py-1 rounded-full text-sm font-bold flex items-center shadow-lg">
                  <Star className="w-4 h-4 mr-1 fill-current" />
                  POPULAR
                </div>
              </div>
            )}

            {/* Discount Badge */}
            <div className="absolute top-4 right-4 z-20">
              <div className="bg-yellow-400 text-orange-900 px-4 py-2 rounded-full text-lg font-bold shadow-lg">
                {offer.discount}
              </div>
            </div>

            {/* Image Section */}
            <div className="relative h-56 bg-orange-200 overflow-hidden">
              <img
                src={offer.image}
                alt={offer.title}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                onError={(e) => {
                  // Fallback background with food emoji
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.nextElementSibling?.classList.remove('hidden');
                }}
              />
              <div className="hidden absolute inset-0 bg-orange-400 flex items-center justify-center">
                <span className="text-6xl">🍕</span>
              </div>
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300"></div>
            </div>

            {/* Content Section */}
            <div className="p-6">
              {/* Category & Timer */}
              <div className="flex items-center justify-between mb-4">
                <span className="bg-orange-100 text-orange-800 text-xs font-semibold px-3 py-1 rounded-full">
                  {offer.category}
                </span>
                <div className="flex items-center text-gray-500 text-sm">
                  <Clock className="w-4 h-4 mr-1" />
                  Until {formatDate(offer.validUntil)}
                </div>
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors duration-200 line-clamp-1">
                {offer.title}
              </h3>
              
              {/* Description */}
              <p className="text-gray-600 mb-4 line-clamp-2 leading-relaxed h-12">{offer.description}</p>

              {/* Stats Row */}
              <div className="flex items-center justify-between mb-4 text-sm text-gray-500">
                <div className="flex items-center space-x-1">
                  <Users className="w-4 h-4" />
                  <span>Perfect for groups</span>
                </div>
                <div className="flex items-center space-x-1">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  <span>Available now</span>
                </div>
              </div>

              {/* Pricing */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex flex-col">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl font-bold text-orange-600">
                      {formatPrice(offer.discountedPrice)}
                    </span>
                    <span className="text-lg text-gray-500 line-through">
                      {formatPrice(offer.originalPrice)}
                    </span>
                  </div>
                  <div className="text-sm text-green-600 font-semibold">
                    Save {formatPrice(offer.originalPrice - offer.discountedPrice)}
                  </div>
                </div>
                
                {/* Savings Badge */}
                <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                  {Math.round(((offer.originalPrice - offer.discountedPrice) / offer.originalPrice) * 100)}% OFF
                </div>
              </div>

              {/* CTA Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleOfferClick(offer);
                }}
                className="w-full bg-orange-600 text-white py-3 px-4 rounded-xl hover:bg-orange-700 transition-all duration-200 flex items-center justify-center space-x-2 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95"
              >
                <span>Claim This Offer</span>
              </button>

              {/* Terms - Expandable */}
              {activeOffer === offer.id && (
                <div className="mt-4 pt-4 border-t border-gray-100 animate-fadeIn">
                  <p className="text-xs text-gray-500">
                    <strong>Terms & Conditions:</strong> {offer.terms}
                  </p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Bottom CTA */}
      <div className="text-center mt-12">
        <p className="text-gray-600 mb-4">Want to see more exclusive deals?</p>
        <button className="bg-white text-orange-600 border-2 border-orange-600 px-8 py-3 rounded-xl font-semibold hover:bg-orange-600 hover:text-white transition-all duration-200 shadow-lg hover:shadow-xl">
          View All Offers
        </button>
      </div>
    </div>
  );
}
