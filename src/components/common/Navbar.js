import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const [user, setUser] = useState(null);
  const [darkMode, setDarkMode] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    // Get user from localStorage
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

    // Get cart count from localStorage
    const storedCart = localStorage.getItem("cart");
    if (storedCart) {
      setCartCount(JSON.parse(storedCart).length);
    }

    // Apply dark mode
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/login");
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <nav className={`${darkMode ? "bg-gray-900 text-white" : "bg-white text-gray-800"} shadow-lg px-6 py-4 sticky top-0 z-50`}>
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2">
          <span className="text-3xl">🍱</span>
          <h2 className="text-2xl font-bold">FoodSaathi</h2>
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center space-x-8">
          <Link 
            to="/" 
            className={`font-semibold hover:text-orange-500 transition ${darkMode ? "text-gray-300" : "text-gray-600"}`}
          >
            Home
          </Link>
          <Link 
            to="/food" 
            className={`font-semibold hover:text-orange-500 transition ${darkMode ? "text-gray-300" : "text-gray-600"}`}
          >
            Order Food
          </Link>
          <Link 
            to="/donate" 
            className={`font-semibold hover:text-orange-500 transition ${darkMode ? "text-gray-300" : "text-gray-600"}`}
          >
            Donate
          </Link>
          <Link 
            to="/volunteer" 
            className={`font-semibold hover:text-orange-500 transition ${darkMode ? "text-gray-300" : "text-gray-600"}`}
          >
            Volunteer
          </Link>
        </div>

        {/* Right Side - Cart, Dark Mode, Auth */}
        <div className="flex items-center space-x-4">
          {/* Cart Icon */}
          <Link 
            to="/cart"
            className="relative text-orange-500 hover:text-orange-600 transition text-2xl"
          >
            🛒
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-2 py-0.5">
                {cartCount}
              </span>
            )}
          </Link>

          {/* Dark Mode Toggle */}
          <button
            onClick={toggleDarkMode}
            className="text-xl hover:text-orange-500 transition"
            title="Toggle dark mode"
          >
            {darkMode ? "☀️" : "🌙"}
          </button>

          {/* Auth Links */}
          {!user ? (
            <div className="hidden sm:flex space-x-4">
              <Link
                to="/login"
                className="text-orange-500 font-semibold hover:text-orange-600 transition"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="bg-orange-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-orange-600 transition"
              >
                Sign Up
              </Link>
            </div>
          ) : (
            <button
              onClick={handleLogout}
              className="bg-red-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-red-600 transition"
            >
              Logout
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
