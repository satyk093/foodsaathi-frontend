import React, { useState, useEffect } from "react";
import Navbar from "../../components/common/Navbar";
import { useNavigate } from "react-router-dom";

function CartPage({ cart, setCart }) {
  const [cartItems, setCartItems] = useState([]);
  const [quantities, setQuantities] = useState({});
  const navigate = useNavigate();

  // Load cart from localStorage on mount
  useEffect(() => {
    const storedCart = localStorage.getItem("cart");
    if (storedCart) {
      const items = JSON.parse(storedCart);
      setCartItems(items);
      
      // Initialize quantities
      const initialQuantities = {};
      items.forEach((item) => {
        initialQuantities[item.id] = 1;
      });
      setQuantities(initialQuantities);
    }
  }, []);

  const removeItem = (itemId) => {
    const updated = cartItems.filter((item) => item.id !== itemId);
    setCartItems(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
    setCart(updated);

    // Remove from quantities
    const newQuantities = { ...quantities };
    delete newQuantities[itemId];
    setQuantities(newQuantities);
  };

  const updateQuantity = (itemId, newQuantity) => {
    if (newQuantity > 0) {
      setQuantities({
        ...quantities,
        [itemId]: newQuantity
      });
    }
  };

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => {
      const quantity = quantities[item.id] || 1;
      return total + item.price * quantity;
    }, 0);
  };

  const getTotalItems = () => {
    return Object.values(quantities).reduce((sum, qty) => sum + qty, 0);
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <Navbar />

      {/* Header */}
      <div className="bg-gradient-to-r from-orange-500 to-orange-400 text-white py-8 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold">Your Shopping Cart</h1>
          <p className="text-orange-100 mt-1">{cartItems.length} item{cartItems.length !== 1 ? "s" : ""} in your cart</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {cartItems.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-lg shadow-md">
            <p className="text-5xl mb-4">🛒</p>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Your cart is empty</h3>
            <p className="text-gray-600 mb-6">Add some delicious food to get started!</p>
            <button
              onClick={() => navigate("/food")}
              className="bg-orange-500 text-white px-8 py-3 rounded-lg font-bold hover:bg-orange-600 transition"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                {cartItems.map((item, index) => (
                  <div
                    key={item.id}
                    className={`p-6 flex justify-between items-center ${
                      index !== cartItems.length - 1 ? "border-b" : ""
                    }`}
                  >
                    <div className="flex-grow">
                      <h3 className="text-xl font-bold text-gray-800">{item.name}</h3>
                      <p className="text-gray-500 text-sm">{item.restaurant}</p>
                      <p className="text-orange-600 font-semibold mt-2">₹{item.price} each</p>
                    </div>

                    <div className="flex items-center gap-4">
                      {/* Quantity Controls */}
                      <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-2">
                        <button
                          onClick={() =>
                            updateQuantity(
                              item.id,
                              (quantities[item.id] || 1) - 1
                            )
                          }
                          className="text-gray-600 hover:text-gray-800 font-bold w-8 h-8 flex items-center justify-center"
                        >
                          −
                        </button>
                        <span className="w-8 text-center font-semibold">
                          {quantities[item.id] || 1}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(
                              item.id,
                              (quantities[item.id] || 1) + 1
                            )
                          }
                          className="text-gray-600 hover:text-gray-800 font-bold w-8 h-8 flex items-center justify-center"
                        >
                          +
                        </button>
                      </div>

                      {/* Price for this item */}
                      <div className="text-right min-w-[80px]">
                        <p className="text-lg font-bold text-gray-800">
                          ₹{item.price * (quantities[item.id] || 1)}
                        </p>
                      </div>

                      {/* Remove Button */}
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-red-500 hover:text-red-700 hover:bg-red-50 p-2 rounded transition"
                        title="Remove item"
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Continue Shopping Button */}
              <div className="mt-6">
                <button
                  onClick={() => navigate("/food")}
                  className="text-orange-600 hover:text-orange-700 font-semibold transition"
                >
                  ← Continue Shopping
                </button>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-md p-6 sticky top-20">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Order Summary</h2>

                {/* Summary Details */}
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="font-semibold">₹{getTotalPrice()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Delivery Fee</span>
                    <span className="font-semibold text-green-600">Free</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Tax (5%)</span>
                    <span className="font-semibold">₹{Math.round(getTotalPrice() * 0.05)}</span>
                  </div>
                  <div className="border-t pt-3 flex justify-between">
                    <span className="text-lg font-bold text-gray-800">Total</span>
                    <span className="text-2xl font-bold text-orange-600">
                      ₹{getTotalPrice() + Math.round(getTotalPrice() * 0.05)}
                    </span>
                  </div>
                </div>

                {/* Promo Code (optional) */}
                <div className="mb-6">
                  <input
                    type="text"
                    placeholder="Apply promo code"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>

                {/* Checkout Button */}
                <button
                  onClick={() => navigate("/order")}
                  className="w-full bg-orange-500 text-white py-3 rounded-lg font-bold hover:bg-orange-600 transition mb-3"
                >
                  Place Order
                </button>

                <button
                  onClick={() => navigate("/")}
                  className="w-full text-orange-600 border border-orange-600 py-3 rounded-lg font-semibold hover:bg-orange-50 transition"
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default CartPage;
