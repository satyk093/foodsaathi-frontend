import React, { useState, useEffect } from "react";
import Navbar from "../../components/common/Navbar";
import { useNavigate } from "react-router-dom";
import { foodItems } from "../../data/mockData";

function FoodPage({ setCart }) {
  const [foods, setFoods] = useState([]);
  const [filteredFoods, setFilteredFoods] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterRestaurant, setFilterRestaurant] = useState("All");
  const [cart, setLocalCart] = useState([]);
  const navigate = useNavigate();

  // 🔒 Protected Route
  useEffect(() => {
    const user = localStorage.getItem("user");
    if (!user) {
      navigate("/login");
    }
  }, [navigate]);

  // 🍱 Load Food Data
  useEffect(() => {
    setFoods(foodItems);
    setFilteredFoods(foodItems);
  }, []);

  // Update local cart from localStorage
  useEffect(() => {
    const storedCart = localStorage.getItem("cart");
    if (storedCart) {
      setLocalCart(JSON.parse(storedCart));
    }
  }, []);

  // Filter foods based on search and restaurant
  useEffect(() => {
    let filtered = foods;

    // Search filter
    if (searchTerm.trim()) {
      filtered = filtered.filter((food) =>
        food.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        food.restaurant.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Restaurant filter
    if (filterRestaurant !== "All") {
      filtered = filtered.filter((food) => food.restaurant === filterRestaurant);
    }

    setFilteredFoods(filtered);
  }, [searchTerm, filterRestaurant, foods]);

  const handleAddToCart = (food) => {
    const updatedCart = [...cart, food];
    setLocalCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    setCart(updatedCart);
  };

  const getRestaurants = () => {
    const restaurants = ["All", ...new Set(foods.map((f) => f.restaurant))];
    return restaurants;
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <Navbar />

      {/* Header */}
      <div className="bg-gradient-to-r from-orange-500 to-orange-400 text-white py-8 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-2">Order Delicious Food</h1>
          <p className="text-orange-100">Browse and order from our featured restaurants</p>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          {/* Search Bar */}
          <input
            type="text"
            placeholder="Search for food or restaurant..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 mb-6 transition"
          />

          {/* Restaurant Filter */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">Filter by Restaurant</h3>
            <div className="flex flex-wrap gap-2">
              {getRestaurants().map((restaurant) => (
                <button
                  key={restaurant}
                  onClick={() => setFilterRestaurant(restaurant)}
                  className={`px-4 py-2 rounded-full font-semibold transition ${
                    filterRestaurant === restaurant
                      ? "bg-orange-500 text-white"
                      : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                  }`}
                >
                  {restaurant}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Food Items Grid */}
        {filteredFoods.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {filteredFoods.map((food) => (
              <div
                key={food.id}
                className="bg-white rounded-lg shadow-md hover:shadow-lg transition overflow-hidden"
              >
                <div className="bg-gradient-to-br from-orange-100 to-orange-50 p-6 text-center">
                  <div className="text-5xl mb-2">🍽️</div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{food.name}</h3>
                  <p className="text-sm text-gray-500 mb-3">{food.restaurant}</p>
                  <p className="text-gray-600 text-sm mb-4">{food.description}</p>

                  {/* Rating and Price */}
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-yellow-500 font-semibold">★ {food.rating}</span>
                    <span className="text-2xl font-bold text-orange-600">₹{food.price}</span>
                  </div>

                  {/* Add to Cart Button */}
                  <button
                    onClick={() => handleAddToCart(food)}
                    className="w-full bg-orange-500 text-white py-3 rounded-lg font-bold hover:bg-orange-600 transition"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-lg shadow-md">
            <p className="text-3xl mb-4">🔍</p>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">No food found</h3>
            <p className="text-gray-600">Try searching for something else or explore different restaurants</p>
          </div>
        )}

        {/* Cart Summary */}
        {cart.length > 0 && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-gray-600">Items in cart:</p>
                <p className="text-3xl font-bold text-orange-600">{cart.length} item{cart.length !== 1 ? "s" : ""}</p>
              </div>
              <button
                onClick={() => navigate("/cart")}
                className="bg-orange-500 text-white px-8 py-3 rounded-lg font-bold hover:bg-orange-600 transition"
              >
                View Cart 🛒
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default FoodPage;
