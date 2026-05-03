import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/common/Navbar";

function OrderPage({ cart, setCart }) {
  const [loading, setLoading] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState("");
  const [deliveryInfo, setDeliveryInfo] = useState({
    address: "",
    phone: "",
    instructions: ""
  });
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setDeliveryInfo({
      ...deliveryInfo,
      [name]: value
    });
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + item.price, 0);
  };

  const handleOrder = async () => {
    if (!deliveryInfo.address || !deliveryInfo.phone) {
      alert("Please fill in delivery address and phone number");
      return;
    }

    const user = JSON.parse(localStorage.getItem("user"));
    setLoading(true);

    try {
      // Simulate API call
      setTimeout(() => {
        const newOrderId = "ORD" + Date.now();
        setOrderId(newOrderId);
        setOrderPlaced(true);

        // Save order to localStorage
        const orders = JSON.parse(localStorage.getItem("orders")) || [];
        orders.push({
          id: newOrderId,
          email: user?.email,
          items: cart,
          total: getTotalPrice(),
          delivery: deliveryInfo,
          date: new Date().toLocaleDateString(),
          status: "Confirmed",
          estimatedDelivery: "30-40 minutes"
        });
        localStorage.setItem("orders", JSON.stringify(orders));

        // Clear cart
        localStorage.removeItem("cart");
        setCart([]);

        setLoading(false);
      }, 1500);
    } catch (err) {
      alert("Order failed. Please try again.");
      setLoading(false);
    }
  };

  if (orderPlaced) {
    return (
      <div className="bg-gray-50 min-h-screen">
        <Navbar />
        
        <div className="max-w-4xl mx-auto px-6 py-12">
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <p className="text-6xl mb-4">🎉</p>
            <h1 className="text-4xl font-bold text-gray-800 mb-2">Order Confirmed!</h1>
            <p className="text-gray-600 mb-6">Thank you for your order. Your food is being prepared.</p>

            {/* Order Details Card */}
            <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-6 text-left">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Order Details</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-gray-600 text-sm">Order ID</p>
                  <p className="text-lg font-bold text-gray-800">{orderId}</p>
                </div>
                <div>
                  <p className="text-gray-600 text-sm">Estimated Delivery</p>
                  <p className="text-lg font-bold text-gray-800">30-40 minutes</p>
                </div>
                <div>
                  <p className="text-gray-600 text-sm">Delivery Address</p>
                  <p className="text-lg font-bold text-gray-800">{deliveryInfo.address}</p>
                </div>
                <div>
                  <p className="text-gray-600 text-sm">Total Amount</p>
                  <p className="text-lg font-bold text-green-600">₹{getTotalPrice() + Math.round(getTotalPrice() * 0.05)}</p>
                </div>
              </div>

              <div className="border-t pt-4">
                <p className="text-gray-600 text-sm mb-2">Items Ordered</p>
                <div className="space-y-1">
                  {cart.map((item, index) => (
                    <p key={index} className="text-gray-700">
                      • {item.name} - ₹{item.price}
                    </p>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <button
                onClick={() => navigate("/orders")}
                className="w-full bg-orange-500 text-white py-3 rounded-lg font-bold hover:bg-orange-600 transition"
              >
                Track Order
              </button>
              <button
                onClick={() => navigate("/food")}
                className="w-full border border-orange-500 text-orange-500 py-3 rounded-lg font-bold hover:bg-orange-50 transition"
              >
                Order More Food
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      <Navbar />

      {/* Header */}
      <div className="bg-gradient-to-r from-orange-500 to-orange-400 text-white py-8 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold">Confirm Your Order</h1>
          <p className="text-orange-100 mt-1">Review and finalize your delivery details</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-12">
        {cart.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-lg shadow-md">
            <p className="text-5xl mb-4">🛒</p>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Your cart is empty</h3>
            <p className="text-gray-600 mb-6">Add items to your cart to place an order</p>
            <button
              onClick={() => navigate("/food")}
              className="bg-orange-500 text-white px-8 py-3 rounded-lg font-bold hover:bg-orange-600 transition"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Order Items */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow-md p-6 mb-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Order Items</h2>
                
                <div className="space-y-3 mb-6">
                  {cart.map((item, index) => (
                    <div
                      key={index}
                      className="flex justify-between items-center p-4 bg-gray-50 rounded-lg"
                    >
                      <div>
                        <h3 className="font-bold text-gray-800">{item.name}</h3>
                        <p className="text-gray-600 text-sm">{item.restaurant}</p>
                      </div>
                      <span className="font-bold text-orange-600">₹{item.price}</span>
                    </div>
                  ))}
                </div>

                {/* Pricing Summary */}
                <div className="border-t pt-4 space-y-2">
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
                  <div className="border-t pt-2 flex justify-between">
                    <span className="text-lg font-bold text-gray-800">Total</span>
                    <span className="text-2xl font-bold text-orange-600">
                      ₹{getTotalPrice() + Math.round(getTotalPrice() * 0.05)}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Delivery Form */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-md p-6 sticky top-20">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Delivery Details</h2>

                <form onSubmit={(e) => { e.preventDefault(); handleOrder(); }} className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Delivery Address *
                    </label>
                    <textarea
                      name="address"
                      value={deliveryInfo.address}
                      onChange={handleInputChange}
                      placeholder="Enter your full address"
                      rows="3"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 transition"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={deliveryInfo.phone}
                      onChange={handleInputChange}
                      placeholder="Your phone"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 transition"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Special Instructions
                    </label>
                    <textarea
                      name="instructions"
                      value={deliveryInfo.instructions}
                      onChange={handleInputChange}
                      placeholder="Any special notes for delivery..."
                      rows="2"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 transition"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-orange-500 text-white py-3 rounded-lg font-bold hover:bg-orange-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? "Placing Order..." : "Place Order"}
                  </button>

                  <button
                    type="button"
                    onClick={() => navigate("/cart")}
                    className="w-full border border-orange-500 text-orange-500 py-3 rounded-lg font-bold hover:bg-orange-50 transition"
                  >
                    Back to Cart
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default OrderPage;
