import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="flex justify-between items-center bg-gray-800 text-white px-8 py-4 shadow-md">
      <h2 className="text-2xl font-bold">FoodSaathi 🍱</h2>

      <div className="flex items-center space-x-6 text-lg">
        <Link to="/" className="hover:text-yellow-400">Home</Link>
        <Link to="/food" className="hover:text-yellow-400">Food</Link>
        <Link to="/cart" className="hover:text-yellow-400">Cart</Link>
        <Link to="/orders" className="hover:text-yellow-400">Orders</Link>

        {!user && (
          <>
            <Link to="/login" className="hover:text-yellow-400">Login</Link>
            <Link to="/register" className="hover:text-yellow-400">Register</Link>
          </>
        )}

        {user && (
          <button
            onClick={() => {
              localStorage.removeItem("user");
              window.location.href = "/login";
            }}
            className="bg-red-500 px-4 py-1 rounded-lg hover:bg-red-600"
          >
            Logout
          </button>
        )}
      </div>
    </div>
  );
}

export default Navbar;