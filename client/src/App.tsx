import { useState, useEffect, useRef } from "react";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { CartProvider, useCart } from "./contexts/CartContext";
import { Header } from "./components/layout/Header";
import { Footer } from "./components/layout/Footer";
import { LoginForm } from "./components/auth/LoginForm";
import { SignUpForm } from "./components/auth/SignUpForm";
import { RestaurantCard } from "./components/restaurant/RestaurantCard";
import { FoodItemCard } from "./components/food/FoodItemCard";
import { CartSidebar } from "./components/cart/CartSidebar";
import { SearchBar } from "./components/search/SearchBar";
import { FeaturedFood } from "./components/home/FeaturedFood";
import { CategorySection } from "./components/home/CategorySection";
import { SpecialOffers } from "./components/home/SpecialOffers";
import { ProfilePage } from "./components/profile/ProfilePage";
import { Restaurant, FoodItem, Category } from "./types";
import { Filter, Star, TrendingUp, ChevronRight } from "lucide-react";
import { FoodCarousel } from "./components/home/FoodCarousel";
import { ScrollingBanner } from "./components/ui/ScrollingBanner";
import { Skiper30 } from "./components/ui/skiper-ui/skiper30";

// Loading Messages Component
const LoadingMessages = () => {
  const [messageIndex, setMessageIndex] = useState(0);
  const messages = [
    "🔍 Finding the best restaurants...",
    "📋 Loading fresh menus...",
    "🍳 Preparing your favorites...",
    "🚚 Getting delivery ready...",
    "✨ Almost there!"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % messages.length);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative">
      <p className="text-orange-600 font-semibold text-base md:text-lg mb-2">
        Loading delicious food...
      </p>
      <div className="text-sm text-gray-500 h-6">
        <span 
          key={messageIndex}
          className="inline-block animate-count-up"
        >
          {messages[messageIndex]}
        </span>
      </div>
    </div>
  );
};

// Loading Counter Component
const LoadingCounter = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCount((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 2;
      });
    }, 100);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="mt-4">
      <span className="text-xs text-gray-400 font-mono">
        {count}% Complete
      </span>
    </div>
  );
};

function MainApp() {
  const { user } = useAuth();
  const { cartCount, addToCart } = useCart();
  const [showLogin, setShowLogin] = useState(false);
  const [showSignUp, setShowSignUp] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [foodItems, setFoodItems] = useState<FoodItem[]>([]);
  const [featuredItems, setFeaturedItems] = useState<FoodItem[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [filteredFoodItems, setFilteredFoodItems] = useState<FoodItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [minLoadingTime, setMinLoadingTime] = useState(true);
  const [dataLoaded, setDataLoaded] = useState(false);

  // Ref for the results section to scroll to
  const resultsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    loadData();
    
    // Ensure minimum 5 seconds loading time
    const minLoadTimer = setTimeout(() => {
      setMinLoadingTime(false);
    }, 5000); // 5 seconds minimum

    return () => clearTimeout(minLoadTimer);
  }, []);

  useEffect(() => {
    filterFoodItems();
  }, [foodItems, selectedCategory, searchQuery]);

  // Watch for when both conditions are met
  useEffect(() => {
    if (!minLoadingTime && dataLoaded) {
      setLoading(false);
    }
  }, [minLoadingTime, dataLoaded]);

  const loadData = async () => {
    try {
      console.log("📡 Loading data from API...");

      const [restaurantsResponse, categoriesResponse, foodItemsResponse] =
        await Promise.all([
          fetch("http://localhost:5000/api/restaurants"),
          fetch("http://localhost:5000/api/categories"),
          fetch("http://localhost:5000/api/food-items"),
        ]);

      const restaurantsData = await restaurantsResponse.json();
      const categoriesData = await categoriesResponse.json();
      const foodItemsData = await foodItemsResponse.json();

      console.log("📊 Data loaded:", {
        restaurants: restaurantsData.data?.length || 0,
        categories: categoriesData.data?.length || 0,
        foodItems: foodItemsData.data?.length || 0,
      });

      if (restaurantsData.success && restaurantsData.data) {
        setRestaurants(restaurantsData.data);
      }

      if (categoriesData.success && categoriesData.data) {
        setCategories(categoriesData.data);
      }

      if (foodItemsData.success && foodItemsData.data) {
        setFoodItems(foodItemsData.data);
        setFeaturedItems(foodItemsData.data.slice(0, 8));
      }
    } catch (error) {
      console.error("Error loading data:", error);
    } finally {
      setDataLoaded(true);
    }
  };

  const filterFoodItems = () => {
    let filtered = foodItems;

    if (searchQuery) {
      filtered = filtered.filter(
        (item) =>
          item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (selectedCategory !== "all") {
      filtered = filtered.filter(
        (item) => (item.category_id || item._id) === selectedCategory
      );
    }

    setFilteredFoodItems(filtered);
  };

  const handleSearch = async (query: string) => {
    console.log("🔍 Searching for:", query);
    setSearchQuery(query);

    if (query.trim() && resultsRef.current) {
      setTimeout(() => {
        const element = resultsRef.current;
        if (element) {
          const offsetTop = element.offsetTop - 100;
          window.scrollTo({
            top: offsetTop,
            behavior: "smooth",
          });
        }
      }, 100);
    }
  };

  const handleCategorySelect = (categoryId: string) => {
    console.log("🏷️ Category selected:", categoryId);
    setSelectedCategory(categoryId);
    setSearchQuery("");

    if (categoryId !== "all" && resultsRef.current) {
      setTimeout(() => {
        const element = resultsRef.current;
        if (element) {
          const offsetTop = element.offsetTop - 100;
          window.scrollTo({
            top: offsetTop,
            behavior: "smooth",
          });
        }
      }, 100);
    }
  };

  const handleAddToCart = async (foodItemId: string, quantity = 1) => {
    try {
      if (!user) {
        setShowLogin(true);
        return;
      }
      await addToCart(foodItemId, quantity);
    } catch (error) {
      console.error("Failed to add to cart:", error);
    }
  };

  const handleRestaurantClick = (restaurant: Restaurant) => {
    console.log("Restaurant clicked:", restaurant);
  };

  const handleOfferClick = (offer: any) => {
    console.log("Special offer clicked:", offer);
  };

  const handleCheckout = () => {
    console.log("Checkout clicked");
  };

  const handleProfileClick = () => {
    setShowProfile(true);
  };

  const handleLogoClick = () => {
    console.log("Logo clicked - redirecting to home");
    setSearchQuery("");
    setSelectedCategory("all");
    setShowLogin(false);
    setShowSignUp(false);
    setShowProfile(false);
    setShowCart(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (loading || minLoadingTime) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-red-50">
        <div className="text-center relative">
          {/* Animated Logo Background */}
          <div className="absolute inset-0 flex items-center justify-center opacity-10">
            <div className="w-40 h-40 md:w-56 md:h-56 bg-gradient-to-br from-orange-400 to-red-500 rounded-full animate-pulse"></div>
          </div>

          {/* Main Loading Animation */}
          <div className="relative z-10">
            {/* Delivery Bike Animation */}
            <div className="relative mb-8">
              <div className="w-16 h-16 md:w-20 md:h-20 mx-auto mb-4 relative">
                {/* Bike Icon */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 md:w-16 md:h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg shadow-lg animate-bounce">
                    <svg className="w-full h-full p-2 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9l-5 4.87L18.18 22 12 18.27 5.82 22 7 13.87 2 9l6.91-.74L12 2z"/>
                    </svg>
                  </div>
                </div>
                
                {/* Moving Circles (Wheels) */}
                <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-gray-400 rounded-full animate-spin"></div>
                <div className="absolute -bottom-2 -right-2 w-4 h-4 bg-gray-400 rounded-full animate-spin"></div>
              </div>

              {/* Road Animation */}
              <div className="w-32 md:w-40 h-1 bg-gray-200 rounded-full mx-auto overflow-hidden">
                <div className="w-8 h-full bg-gradient-to-r from-orange-500 to-yellow-500 rounded-full animate-pulse transform translate-x-0 animate-[roadMove_2s_ease-in-out_infinite]"></div>
              </div>
            </div>

            {/* Floating Food Icons */}
            <div className="relative mb-6">
              <div className="absolute -top-8 -left-12 animate-float text-2xl">🍕</div>
              <div className="absolute -top-6 -right-12 animate-float-delayed text-2xl">🍔</div>
              <div className="absolute -top-10 left-0 animate-float-slow text-2xl">🍜</div>
              <div className="absolute -top-4 -right-8 animate-float-fast text-xl">🍛</div>
              <div className="absolute -top-12 -left-8 animate-float-medium text-xl">🌮</div>
            </div>

            {/* SpeedyBites Logo/Text */}
            <div className="mb-6">
              <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-orange-600 via-red-500 to-yellow-500 bg-clip-text text-transparent animate-pulse">
                SpeedyBites
              </h1>
              <div className="flex justify-center items-center mt-2">
                <div className="w-2 h-2 bg-orange-500 rounded-full mx-1 animate-bounce"></div>
                <div className="w-2 h-2 bg-red-500 rounded-full mx-1 animate-bounce animate-delay-100"></div>
                <div className="w-2 h-2 bg-yellow-500 rounded-full mx-1 animate-bounce animate-delay-200"></div>
              </div>
            </div>

            {/* Enhanced Loading Messages with Progressive Text */}
            <LoadingMessages />

            {/* Progress Bar with 5-second timing */}
            <div className="w-64 md:w-80 h-2 bg-gray-200 rounded-full mx-auto mt-6 overflow-hidden">
              <div className="h-full bg-gradient-to-r from-orange-500 via-red-500 to-yellow-500 rounded-full animate-[progressBar_5s_ease-out_forwards]"></div>
            </div>

            {/* Loading Percentage */}
            <LoadingCounter />
          </div>

          {/* Enhanced Floating Particles */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-orange-400 rounded-full animate-twinkle"></div>
            <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-red-400 rounded-full animate-twinkle animate-delay-500"></div>
            <div className="absolute bottom-1/4 left-1/3 w-1 h-1 bg-yellow-400 rounded-full animate-twinkle animate-delay-1000"></div>
            <div className="absolute top-1/2 right-1/4 w-1 h-1 bg-orange-300 rounded-full animate-twinkle animate-delay-1500"></div>
            <div className="absolute bottom-1/3 right-1/2 w-1 h-1 bg-red-300 rounded-full animate-twinkle animate-delay-2000"></div>
          </div>
        </div>

        {/* Enhanced Custom CSS for 5-second animations */}
        <style>{`
          @keyframes float {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-10px) rotate(5deg); }
          }
          @keyframes float-delayed {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-8px) rotate(-3deg); }
          }
          @keyframes float-slow {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-6px); }
          }
          @keyframes float-fast {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-12px) rotate(8deg); }
          }
          @keyframes float-medium {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-9px) rotate(-5deg); }
          }
          @keyframes roadMove {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(300%); }
          }
          @keyframes progressBar {
            0% { width: 0%; }
            20% { width: 15%; }
            40% { width: 35%; }
            60% { width: 55%; }
            80% { width: 80%; }
            100% { width: 100%; }
          }
          @keyframes twinkle {
            0%, 100% { opacity: 0; }
            50% { opacity: 1; }
          }
          @keyframes countUp {
            0% { opacity: 0; transform: translateY(10px); }
            100% { opacity: 1; transform: translateY(0); }
          }
          .animate-float { animation: float 3s ease-in-out infinite; }
          .animate-float-delayed { animation: float-delayed 3s ease-in-out infinite 0.5s; }
          .animate-float-slow { animation: float-slow 4s ease-in-out infinite; }
          .animate-float-fast { animation: float-fast 2.5s ease-in-out infinite 0.3s; }
          .animate-float-medium { animation: float-medium 3.5s ease-in-out infinite 0.7s; }
          .animate-delay-100 { animation-delay: 0.1s; }
          .animate-delay-200 { animation-delay: 0.2s; }
          .animate-delay-500 { animation-delay: 0.5s; }
          .animate-delay-1000 { animation-delay: 1s; }
          .animate-delay-1500 { animation-delay: 1.5s; }
          .animate-delay-2000 { animation-delay: 2s; }
          .animate-twinkle { animation: twinkle 2s ease-in-out infinite; }
          .animate-count-up { animation: countUp 0.5s ease-out; }
        `}</style>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFFAF2] overflow-x-hidden relative">
      {/* Header */}
      <Header
        onLoginClick={() => setShowLogin(true)}
        onSignUpClick={() => setShowSignUp(true)}
        onCartClick={() => setShowCart(true)}
        onProfileClick={handleProfileClick}
        onLogoClick={handleLogoClick}
        cartCount={cartCount}
      />

      <main className="overflow-x-hidden relative">
        {/* Hero Section */}
        <div
          className="h-screen bg-cover bg-center bg-no-repeat relative flex items-center justify-center"
          style={{
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('/images/table2.png')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundAttachment: window.innerWidth > 768 ? "fixed" : "scroll",
            marginTop: "-80px",
            paddingTop: "80px",
          }}
        >
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-white z-10 w-full transform -translate-y-8 sm:-translate-y-12 md:-translate-y-16">
            <div className="max-w-5xl mx-auto">
              <h1 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold mb-4 sm:mb-6 md:mb-8 drop-shadow-2xl leading-tight px-2">
                Delicious Food, Delivered Fast!
              </h1>
              <p className="text-base xs:text-lg sm:text-xl md:text-2xl lg:text-3xl mb-6 sm:mb-8 md:mb-12 max-w-4xl mx-auto drop-shadow-lg px-4">
                Order from the best restaurants in your area
              </p>

              <div className="w-full max-w-3xl mx-auto px-4 sm:px-6 mb-8 sm:mb-12">
                <SearchBar onSearch={handleSearch} />
              </div>
            </div>
          </div>

          {!searchQuery && (
            <div className="absolute bottom-6 sm:bottom-8 md:bottom-12 left-1/2 transform -translate-x-1/2 z-10">
              <div className="animate-bounce cursor-pointer" onClick={() => {
                window.scrollTo({
                  top: window.innerHeight,
                  behavior: 'smooth'
                });
              }}>
                <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-white/10 backdrop-blur-sm border-2 border-white/50 rounded-full flex items-center justify-center hover:bg-white/30 transition-all duration-300">
                  <svg
                    className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="bg-gray-50 overflow-x-hidden w-full">
          {(searchQuery || selectedCategory !== "all") && (
            <div className="w-full" ref={resultsRef}>
              <div className="container mx-auto px-4 py-8 md:py-16">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 md:mb-8 gap-4">
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                    {searchQuery ? (
                      <>
                        Search Results for "
                        <span className="text-orange-600">{searchQuery}</span>"
                        <span className="block md:inline text-base md:text-lg font-normal text-gray-600 md:ml-2">
                          ({filteredFoodItems.length} items found)
                        </span>
                      </>
                    ) : (
                      <>
                        {categories.find(
                          (c) => (c._id || c.id) === selectedCategory
                        )?.name || "All Items"}
                        <span className="block md:inline text-base md:text-lg font-normal text-gray-600 md:ml-2">
                          ({filteredFoodItems.length} items)
                        </span>
                      </>
                    )}
                  </h2>

                  <button
                    onClick={() => {
                      setSearchQuery("");
                      setSelectedCategory("all");
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="px-4 md:px-5 py-2 md:py-2.5 text-sm md:text-base text-orange-600 font-semibold hover:text-white transition-colors border-2 border-orange-600 rounded-xl md:rounded-2xl hover:bg-orange-600 w-fit"
                  >
                    Clear Search
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
                  {filteredFoodItems.map((item) => (
                    <FoodItemCard
                      key={item._id || item.id}
                      foodItem={item}
                      onAddToCart={(quantity) =>
                        handleAddToCart(item._id || item.id, quantity)
                      }
                    />
                  ))}
                </div>

                {filteredFoodItems.length === 0 && (
                  <div className="text-center py-8 md:py-12 px-4">
                    <div className="text-4xl md:text-6xl mb-4">🔍</div>
                    <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-2">
                      No results found
                    </h3>
                    <p className="text-gray-500 mb-6 max-w-md mx-auto">
                      Try searching with different keywords or browse our
                      categories below
                    </p>
                    <button
                      onClick={() => {
                        setSearchQuery("");
                        setSelectedCategory("all");
                      }}
                      className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-6 py-3 rounded-lg font-medium hover:from-yellow-500 hover:to-orange-600 transition-all duration-200 shadow-lg"
                    >
                      Browse All Items
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {!searchQuery && selectedCategory === "all" && (
            <div className="w-full overflow-x-hidden relative">
              <div className="w-full overflow-x-hidden relative z-10">
                <ScrollingBanner speed={60} />
              </div>

              <div className="w-full overflow-x-hidden relative z-10">
                <FoodCarousel autoplay={true} />
              </div>

              <div className="w-full relative z-10">
                <div className="container mx-auto px-4 py-8 md:py-16">
                  <div className="mb-8 md:mb-12">
                    <FeaturedFood
                      items={featuredItems}
                      onAddToCart={handleAddToCart}
                    />
                  </div>

                  <div className="mb-8 md:mb-12">
                    <CategorySection
                      categories={categories}
                      onCategoryClick={handleCategorySelect}
                      selectedCategory={selectedCategory}
                    />
                  </div>

                  <div className="mb-20 md:mb-28">
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 md:mb-8 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-3">
                      <TrendingUp className="w-6 h-6 md:w-8 md:h-8 text-orange-600" />
                      Popular Restaurants
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                      {restaurants.map((restaurant) => (
                        <RestaurantCard
                          key={restaurant._id || restaurant.id}
                          restaurant={restaurant}
                          onClick={() => handleRestaurantClick(restaurant)}
                        />
                      ))}
                    </div>
                  </div>

                  <Skiper30 />

                  <div className="mt-12 md:mt-16 mb-8 md:mb-12">
                    <SpecialOffers onOfferClick={handleOfferClick} />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />

      {showLogin && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-4 md:p-6 w-full max-w-md mx-4">
            <LoginForm
              onClose={() => setShowLogin(false)}
              onSwitchToSignUp={() => {
                setShowLogin(false);
                setShowSignUp(true);
              }}
            />
          </div>
        </div>
      )}

      {showSignUp && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-4 md:p-6 w-full max-w-md mx-4">
            <SignUpForm
              onClose={() => setShowSignUp(false)}
              onSwitchToLogin={() => {
                setShowSignUp(false);
                setShowLogin(true);
              }}
            />
          </div>
        </div>
      )}

      {showProfile && <ProfilePage onClose={() => setShowProfile(false)} />}

      <CartSidebar
        isOpen={showCart}
        onClose={() => setShowCart(false)}
        onCheckout={handleCheckout}
      />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <MainApp />
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
