import { useState, useRef, useEffect } from "react";
import {
  ShoppingCart,
  User,
  ChevronDown,
  Settings,
  LogOut,
} from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";
import { useCart } from "../../contexts/CartContext";

interface HeaderProps {
  onLoginClick: () => void;
  onSignUpClick: () => void;
  onCartClick: () => void;
  onProfileClick?: () => void;
  onLogoClick?: () => void;
  cartCount: number;
}

export function Header({
  onLoginClick,
  onSignUpClick,
  onCartClick,
  onProfileClick,
  onLogoClick,
  cartCount,
}: HeaderProps) {
  const { user, signOut } = useAuth();
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleSignOut = async () => {
    await signOut();
    setIsUserMenuOpen(false);
  };

  const handleProfileClick = () => {
    console.log("Profile clicked in Header");
    if (onProfileClick) {
      onProfileClick();
    }
    setIsUserMenuOpen(false);
  };

  const handleLogoClick = () => {
    console.log("Logo clicked - redirecting to home");
    if (onLogoClick) {
      onLogoClick();
    }
    setIsUserMenuOpen(false);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsUserMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <header className="bg-[#fcfbf7] shadow-sm border-b border-gray-200 sticky top-0 z-40">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center">
            <img
              src="/images/SpeedyBites.png"
              alt="SpeedyBites Logo"
              className="h-14 w-auto object-contain cursor-pointer hover:scale-105 transition-transform duration-200 active:scale-95"
              onClick={handleLogoClick}
              onError={(e) => {
                console.error("Logo failed to load");
                e.currentTarget.style.display = "none";
                e.currentTarget.nextElementSibling?.classList.remove("hidden");
              }}
            />
            <div
              className="hidden w-16 h-16 bg-orange-600 rounded-lg flex items-center justify-center cursor-pointer hover:scale-105 transition-transform duration-200 active:scale-95"
              onClick={handleLogoClick}
            >
              <span className="text-white font-bold text-3xl">🍔</span>
            </div>
          </div>

          {/* Right side */}
          <div className="flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-4">
                <div className="relative" ref={dropdownRef}>
                  <button
                    onClick={() => {
                      console.log("User menu clicked");
                      setIsUserMenuOpen(!isUserMenuOpen);
                    }}
                    className="flex items-center space-x-2 bg-gray-50 px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors shadow-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 border border-gray-200"
                  >
                    <div className="w-8 h-8 bg-orange-600 rounded-full flex items-center justify-center">
                      <User className="w-4 h-4 text-white" />
                    </div>
                    <div className="hidden md:block text-left">
                      <div className="text-xs text-gray-500">
                        Hi, {user.full_name?.split(" ")[0] || "User"}
                      </div>
                      <div className="text-sm font-medium text-gray-900 truncate max-w-32">
                        {user.email}
                      </div>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${
                        isUserMenuOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isUserMenuOpen && (
                    <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                      <div className="px-4 py-3 border-b border-gray-100">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-orange-600 rounded-full flex items-center justify-center">
                            <User className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <div className="font-medium text-gray-900">
                              {user.full_name}
                            </div>
                            <div className="text-sm text-gray-500">
                              {user.email}
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="py-2">
                        <button
                          onClick={handleProfileClick}
                          className="w-full flex items-center space-x-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                        >
                          <Settings className="w-4 h-4" />
                          <span>Profile</span>
                        </button>

                        <div className="border-t border-gray-100 my-2"></div>

                        <button
                          onClick={handleSignOut}
                          className="w-full flex items-center space-x-3 px-4 py-2 text-sm text-orange-600 hover:bg-orange-50 transition-colors"
                        >
                          <LogOut className="w-4 h-4" />
                          <span>Sign Out</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <button
                  onClick={onLoginClick}
                  className="text-orange-600 font-medium border border-orange-600 rounded-lg py-2 px-6 transition-all duration-200 shadow-lg hover:bg-orange-600/20"
                >
                  Login
                </button>

                <button
                  onClick={onSignUpClick}
                  className="text-white px-6 py-2 rounded-lg font-medium bg-orange-600 transition-all duration-200 shadow-lg hover:bg-orange-700"
                >
                  Sign up
                </button>
              </div>
            )}

            {/* Cart */}
            <button
              onClick={onCartClick}
              className="relative p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors shadow-lg group border border-gray-200"
            >
              <ShoppingCart className="w-6 h-6 text-gray-700 group-hover:text-orange-600 transition-colors" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-orange-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold min-w-[24px]">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
