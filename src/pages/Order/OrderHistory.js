import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/common/Navbar";

function OrderHistory() {
  const [orders, setOrders] = useState([]);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (!storedUser) {
      navigate("/login");
      return;
    }

    setUser(storedUser);

    // Load orders from localStorage
    const storedOrders = JSON.parse(localStorage.getItem("orders")) || [];
    setOrders(storedOrders);
  }, [navigate]);

  const getStatusColor = (status) => {
    switch (status) {
      case "Confirmed":
        return "bg-green-100 text-green-800";
      case "Preparing":
        return "bg-blue-100 text-blue-800";
      case "Out for Delivery":
        return "bg-orange-100 text-orange-800";
      case "Delivered":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <Navbar />

      {/* Header */}
      <div className="bg-gradient-to-r from-orange-500 to-orange-400 text-white py-8 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold">My Orders</h1>
          <p className="text-orange-100 mt-1">Track your food orders and delivery status</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {orders.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-lg shadow-md">
            <p className="text-5xl mb-4">📦</p>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">No orders yet</h3>
            <p className="text-gray-600 mb-6">Start ordering delicious food now!</p>
            <button
              onClick={() => navigate("/food")}
              className="bg-orange-500 text-white px-8 py-3 rounded-lg font-bold hover:bg-orange-600 transition"
            >
              Order Now
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Orders List */}
            {orders.map((order) => (
              <div
                key={order.id}
                className="bg-white rounded-lg shadow-md hover:shadow-lg transition overflow-hidden"
              >
                {/* Top Bar with Status */}
                <div className={`h-1 ${
                  order.status === "Delivered" 
                    ? "bg-green-500" 
                    : order.status === "Out for Delivery"
                    ? "bg-orange-500"
                    : "bg-blue-500"
                }`}></div>

                <div className="p-6">
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-800">Order #{order.id}</h3>
                      <p className="text-gray-600 text-sm">📅 {order.date}</p>
                    </div>
                    <span className={`px-4 py-2 rounded-full font-bold text-sm ${getStatusColor(order.status)}`}>
                      {order.status}
                    </span>
                  </div>

                  {/* Order Items */}
                  <div className="mb-6 pb-6 border-b">
                    <h4 className="font-bold text-gray-800 mb-3">Items:</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {order.items.map((item, index) => (
                        <div key={index} className="bg-gray-50 p-3 rounded-lg">
                          <p className="font-semibold text-gray-800">{item.name}</p>
                          <p className="text-gray-600 text-sm">{item.restaurant}</p>
                          <p className="text-orange-600 font-bold">₹{item.price}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Delivery Details */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div>
                      <p className="text-gray-600 text-sm font-semibold mb-1">Delivery Address</p>
                      <p className="text-gray-800">{order.delivery?.address}</p>
                    </div>
                    <div>
                      <p className="text-gray-600 text-sm font-semibold mb-1">Phone</p>
                      <p className="text-gray-800">{order.delivery?.phone}</p>
                    </div>
                    <div>
                      <p className="text-gray-600 text-sm font-semibold mb-1">Estimated Delivery</p>
                      <p className="text-gray-800">{order.estimatedDelivery}</p>
                    </div>
                  </div>

                  {/* Order Summary */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-600">Subtotal</span>
                      <span className="font-semibold">₹{Math.floor(order.total)}</span>
                    </div>
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-600">Tax (5%)</span>
                      <span className="font-semibold">₹{Math.round(order.total * 0.05)}</span>
                    </div>
                    <div className="border-t pt-2 flex justify-between">
                      <span className="font-bold text-gray-800">Total</span>
                      <span className="text-lg font-bold text-orange-600">
                        ₹{order.total + Math.round(order.total * 0.05)}
                      </span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-6 flex gap-3">
                    <button className="flex-1 bg-orange-500 text-white py-2 rounded-lg font-bold hover:bg-orange-600 transition">
                      Track Order
                    </button>
                    <button
                      onClick={() => navigate("/food")}
                      className="flex-1 border border-orange-500 text-orange-500 py-2 rounded-lg font-bold hover:bg-orange-50 transition"
                    >
                      Order Again
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Order Stats */}
        {orders.length > 0 && (
          <div className="mt-12 grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-white rounded-lg shadow-md p-6 text-center">
              <p className="text-3xl mb-2">📦</p>
              <p className="text-gray-600 text-sm">Total Orders</p>
              <p className="text-2xl font-bold text-gray-800">{orders.length}</p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6 text-center">
              <p className="text-3xl mb-2">✅</p>
              <p className="text-gray-600 text-sm">Delivered</p>
              <p className="text-2xl font-bold text-green-600">
                {orders.filter(o => o.status === "Delivered").length}
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6 text-center">
              <p className="text-3xl mb-2">⏳</p>
              <p className="text-gray-600 text-sm">In Progress</p>
              <p className="text-2xl font-bold text-blue-600">
                {orders.filter(o => o.status !== "Delivered").length}
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6 text-center">
              <p className="text-3xl mb-2">💰</p>
              <p className="text-gray-600 text-sm">Total Spent</p>
              <p className="text-2xl font-bold text-orange-600">
                ₹{orders.reduce((sum, o) => sum + o.total + Math.round(o.total * 0.05), 0)}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default OrderHistory;
