import { useState, useRef, useEffect } from "react";
import {
  Search,
  MapPin,
  Navigation,
  ChevronDown,
} from "lucide-react";

interface LocationData {
  address: string;
  latitude: number;
  longitude: number;
}

interface SearchBarProps {
  onSearch: (query: string) => void;
}

export function SearchBar({ onSearch }: SearchBarProps) {
  const [query, setQuery] = useState('');
  const [currentLocation, setCurrentLocation] = useState<string>('Current Location');
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [isGettingLocation, setIsGettingLocation] = useState(false);
  const [locationError, setLocationError] = useState<string>("");

  // Load saved location on component mount
  useEffect(() => {
    const loadSavedLocation = () => {
      try {
        const savedLocation = localStorage.getItem('userLocation');
        if (savedLocation) {
          const locationData: LocationData = JSON.parse(savedLocation);
          if (locationData.address) {
            // Truncate long addresses for better display - responsive lengths
            const maxLength = window.innerWidth < 640 ? 15 : window.innerWidth < 1024 ? 20 : 25;
            const address = locationData.address.length > maxLength 
              ? `${locationData.address.substring(0, maxLength)}...` 
              : locationData.address;
            setCurrentLocation(address);
          }
        }
      } catch (error) {
        console.error('Failed to load saved location:', error);
        setCurrentLocation('Current Location');
      }
    };

    // Load initially
    loadSavedLocation();

    // Listen for storage changes (when location is updated in header)
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'userLocation') {
        loadSavedLocation();
      }
    };

    // Handle window resize to adjust location text length
    const handleResize = () => {
      loadSavedLocation();
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('resize', handleResize);

    // Also listen for custom events (for same-tab updates)
    const handleLocationUpdate = () => {
      loadSavedLocation();
    };

    window.addEventListener('locationUpdated', handleLocationUpdate);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('locationUpdated', handleLocationUpdate);
    };
  }, []);

  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      setLocationError("Geolocation is not supported by this browser");
      return;
    }

    setIsGettingLocation(true);
    setLocationError("");

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;

        try {
          // Reverse geocoding to get address
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&addressdetails=1`
          );
          const data = await response.json();

          let address = "Current Location";
          if (data.display_name) {
            // Extract meaningful address parts
            const addressParts = data.display_name.split(",");
            if (addressParts.length >= 2) {
              address = `${addressParts[0]}, ${addressParts[1]}`.trim();
            } else {
              address = data.display_name;
            }
          }

          const locationData: LocationData = {
            address,
            latitude,
            longitude,
          };

          setCurrentLocation(address.length > 25 ? `${address.substring(0, 25)}...` : address);
          localStorage.setItem("userLocation", JSON.stringify(locationData));
          window.dispatchEvent(new Event('locationUpdated'));
          setIsLocationModalOpen(false);
          console.log("Location detected:", locationData);
        } catch (error) {
          console.error("Reverse geocoding failed:", error);
          const fallbackAddress = "Current Location";
          setCurrentLocation(fallbackAddress);

          const locationData: LocationData = {
            address: fallbackAddress,
            latitude,
            longitude,
          };
          localStorage.setItem("userLocation", JSON.stringify(locationData));
          window.dispatchEvent(new Event('locationUpdated'));
          setIsLocationModalOpen(false);
        }
        setIsGettingLocation(false);
      },
      (error) => {
        let errorMessage = "Failed to get location";
        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMessage =
              "Location access denied. Please enable location access in your browser settings.";
            break;
          case error.POSITION_UNAVAILABLE:
            errorMessage = "Location information is unavailable";
            break;
          case error.TIMEOUT:
            errorMessage = "Location request timed out";
            break;
        }

        setLocationError(errorMessage);
        setIsGettingLocation(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000, // 5 minutes
      }
    );
  };

  const handleLocationSelect = (address: string) => {
    const truncatedAddress = address.length > 25 ? `${address.substring(0, 25)}...` : address;
    setCurrentLocation(truncatedAddress);
    const locationData: LocationData = {
      address,
      latitude: 0, // You can add actual coordinates if needed
      longitude: 0,
    };
    localStorage.setItem("userLocation", JSON.stringify(locationData));
    window.dispatchEvent(new Event('locationUpdated'));
    setIsLocationModalOpen(false);
  };

  const handleSearch = () => {
    onSearch(query.trim());
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSearch();
  };

  return (
    <>
      <div className="w-full max-w-4xl mx-auto px-2 sm:px-4">
        <form onSubmit={handleSubmit} className="relative">
          <div className="bg-white rounded-xl sm:rounded-2xl shadow-lg border border-gray-200 p-2 sm:p-2 flex flex-col sm:flex-row items-center hover:shadow-xl transition-shadow duration-300">
            
            {/* Search Input Section */}
            <div className="flex-1 flex items-center w-full sm:w-auto min-w-0">
              <Search className="ml-3 sm:ml-4 w-4 h-4 sm:w-5 sm:h-5 text-gray-400 flex-shrink-0" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Search for restaurants and food"
                className="flex-1 px-3 sm:px-4 py-2 sm:py-3 text-base sm:text-lg border-0 focus:outline-none focus:ring-0 text-gray-900 placeholder-gray-500 min-w-0"
                style={{ fontSize: '16px' }} // Prevent zoom on iOS
              />
            </div>
            
            {/* Location Section - Desktop & Tablet */}
            <div className="hidden lg:flex items-center border-l border-gray-200 pl-3 sm:pl-4 pr-2 flex-shrink-0">
              <button
                type="button"
                onClick={() => setIsLocationModalOpen(true)}
                className="flex items-center hover:bg-gray-50 rounded-lg p-1 transition-colors"
              >
                <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-orange-600 mr-2 flex-shrink-0" />
                <div className="flex flex-col min-w-0">
                  <span className="text-xs text-gray-500 self-start whitespace-nowrap">Deliver to</span>
                  <div className="flex items-center">
                    <span className="font-medium text-gray-900 text-sm max-w-24 xl:max-w-32 truncate">
                      {currentLocation}
                    </span>
                    <ChevronDown className="w-3 h-3 text-gray-400 ml-1 flex-shrink-0" />
                  </div>
                </div>
              </button>
            </div>

            {/* Mobile Location Section */}
            <div className="flex lg:hidden items-center justify-center w-full sm:w-auto mt-2 sm:mt-0 sm:ml-2 px-2 sm:px-0">
              <button
                type="button"
                onClick={() => setIsLocationModalOpen(true)}
                className="flex items-center bg-gray-50 rounded-lg px-3 py-1.5 text-sm hover:bg-gray-100 transition-colors"
              >
                <MapPin className="w-4 h-4 text-orange-600 mr-2 flex-shrink-0" />
                <span className="text-gray-600 mr-1">To:</span>
                <span className="font-medium text-gray-900 truncate max-w-32 sm:max-w-40">
                  {currentLocation}
                </span>
                <ChevronDown className="w-3 h-3 text-gray-400 ml-1 flex-shrink-0" />
              </button>
            </div>

            {/* Search Button */}
            <button
              type="submit"
              disabled={!query.trim()}
              className={`w-full sm:w-auto px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg font-medium transition-all duration-200 ml-0 sm:ml-2 mt-2 sm:mt-0 shadow-lg text-sm sm:text-base ${
                !query.trim()
                  ? 'bg-gray-300 text-gray-700 cursor-not-allowed'
                  : 'text-white bg-orange-600 hover:bg-orange-700 hover:shadow-xl active:scale-95'
              }`}
            >
              Search
            </button>
          </div>

          {/* Mobile Location Fallback - Only show if no location in main area */}
          <div className="block sm:hidden mt-2">
            <div className="text-center text-xs text-gray-500">
              <MapPin className="w-3 h-3 inline mr-1" />
              Delivering to: <span className="font-medium text-gray-700">{currentLocation}</span>
            </div>
          </div>
        </form>
      </div>

      {/* Location Modal - Full Screen on Mobile, Centered on Desktop */}
      {isLocationModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          {/* Desktop: Centered Modal, Mobile: Full Screen */}
          <div className="bg-white w-full max-w-md mx-4 rounded-lg md:rounded-lg h-full md:h-auto flex flex-col md:block">
            
            {/* Header - Fixed on Mobile */}
            <div className="flex-shrink-0 flex items-center justify-between p-4 md:p-6 border-b md:border-b-0">
              <h2 className="text-xl md:text-2xl font-semibold text-gray-900">Select Location</h2>
              <button
                onClick={() => setIsLocationModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 p-1 rounded-full hover:bg-gray-100 transition-colors"
              >
                <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Content - Scrollable on Mobile */}
            <div className="flex-1 overflow-y-auto p-4 md:p-6 md:pt-0">
              {/* Current Location Button */}
              <button
                onClick={getCurrentLocation}
                disabled={isGettingLocation}
                className="w-full flex items-center justify-center space-x-3 p-4 mb-4 rounded-lg bg-orange-50 hover:bg-orange-100 text-orange-700 transition-colors disabled:opacity-50 border border-orange-200"
              >
                <Navigation
                  className={`w-5 h-5 ${isGettingLocation ? "animate-spin" : ""}`}
                />
                <span className="font-medium">
                  {isGettingLocation ? "Getting your location..." : "Use Current Location"}
                </span>
              </button>

              <div className="text-center text-xs text-orange-600 mb-6">
                Automatically detect your location
              </div>

              {/* Error Message */}
              {locationError && (
                <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-sm text-red-700">{locationError}</p>
                </div>
              )}

              {/* Popular Areas */}
              <div className="space-y-2">
                <h4 className="text-sm font-medium text-gray-700 mb-3">
                  Popular Areas
                </h4>
                
                {[
                  "Downtown",
                  "City Center",
                  "Business District", 
                  "University Area",
                  "Shopping Mall Area",
                  "Airport Area",
                  "Railway Station",
                  "Tech Park",
                ].map((location) => (
                  <button
                    key={location}
                    onClick={() => handleLocationSelect(location)}
                    className="w-full text-left p-3 hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-b-0 rounded-lg"
                  >
                    <div className="flex items-center space-x-3">
                      <MapPin className="w-4 h-4 text-gray-400 flex-shrink-0" />
                      <div>
                        <div className="font-medium text-gray-900 text-sm">
                          {location}
                        </div>
                        <div className="text-xs text-gray-500">
                          Popular delivery area
                        </div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
