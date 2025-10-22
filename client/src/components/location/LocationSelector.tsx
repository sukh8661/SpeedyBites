import { useState } from 'react';
import { MapPin, Navigation, Search, X } from 'lucide-react';
import { useGeolocation } from '../../hooks/useGeolocation';

interface LocationSelectorProps {
  onLocationSelect: (location: { address: string; latitude: number; longitude: number }) => void;
  currentLocation?: string;
}

export function LocationSelector({ onLocationSelect, currentLocation }: LocationSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const { latitude, longitude, address, loading, error, getCurrentLocation } = useGeolocation();

  const handleUseCurrentLocation = () => {
    getCurrentLocation();
  };

  const searchLocations = async (query: string) => {
    if (query.length < 3) {
      setSearchResults([]);
      return;
    }

    setIsSearching(true);
    try {
      // Using OpenStreetMap Nominatim for geocoding
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=5&addressdetails=1`
      );
      const results = await response.json();
      setSearchResults(results);
    } catch (error) {
      console.error('Search failed:', error);
      setSearchResults([]);
    } finally {
      setIsSearching(false);
    }
  };

  const handleLocationSelect = (location: any) => {
    onLocationSelect({
      address: location.display_name,
      latitude: parseFloat(location.lat),
      longitude: parseFloat(location.lon)
    });
    setIsOpen(false);
    setSearchQuery('');
    setSearchResults([]);
  };

  // Auto-select when geolocation succeeds
  React.useEffect(() => {
    if (latitude && longitude && address) {
      onLocationSelect({ address, latitude, longitude });
      setIsOpen(false);
    }
  }, [latitude, longitude, address, onLocationSelect]);

  return (
    <div className="relative">
      {/* Location Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center space-x-2 text-gray-700 bg-gray-50 px-4 py-2 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors border border-gray-200"
      >
        <MapPin className="w-5 h-5 text-red-600" />
        <span className="font-medium">
          {currentLocation || 'Select Location'}
        </span>
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Location Modal */}
      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg w-full max-w-md mx-4 max-h-[80vh] overflow-hidden">
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">Select Location</h3>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-4">
              {/* Current Location Button */}
              <button
                onClick={handleUseCurrentLocation}
                disabled={loading}
                className="w-full flex items-center space-x-3 p-3 rounded-lg bg-red-50 hover:bg-red-100 text-red-700 transition-colors mb-4"
              >
                <Navigation className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
                <div className="text-left">
                  <div className="font-medium">
                    {loading ? 'Getting location...' : 'Use Current Location'}
                  </div>
                  {error && (
                    <div className="text-xs text-red-500">{error}</div>
                  )}
                </div>
              </button>

              {/* Search Input */}
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    searchLocations(e.target.value);
                  }}
                  placeholder="Search for area, street name..."
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                />
                {isSearching && (
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-red-600"></div>
                  </div>
                )}
              </div>

              {/* Search Results */}
              <div className="max-h-60 overflow-y-auto">
                {searchResults.map((location, index) => (
                  <button
                    key={index}
                    onClick={() => handleLocationSelect(location)}
                    className="w-full text-left p-3 hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-b-0"
                  >
                    <div className="flex items-start space-x-3">
                      <MapPin className="w-4 h-4 text-gray-400 mt-1 flex-shrink-0" />
                      <div>
                        <div className="font-medium text-gray-900 text-sm">
                          {location.display_name}
                        </div>
                        {location.address && (
                          <div className="text-xs text-gray-500 mt-1">
                            {location.address.country}
                          </div>
                        )}
                      </div>
                    </div>
                  </button>
                ))}
                
                {searchQuery.length >= 3 && searchResults.length === 0 && !isSearching && (
                  <div className="p-4 text-center text-gray-500">
                    No locations found
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
