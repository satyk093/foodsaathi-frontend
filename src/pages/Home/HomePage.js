import React from "react";
import Navbar from "../../components/common/Navbar";
import { useNavigate } from "react-router-dom";

function HomePage() {
  const navigate = useNavigate();

  return (
    <div>
      <Navbar />

      <div className="flex flex-col items-center justify-center h-[80vh] text-center">
        <h1 className="text-5xl font-bold mb-4">
          Welcome to FoodSaathi 🍱
        </h1>

        <p className="text-gray-600 text-lg mb-6">
          Delicious food at your doorstep
        </p>

        <div className="space-x-4">
          <button
            onClick={() => navigate("/food")}
            className="bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600"
          >
            Explore Food 🍔
          </button>

          <button
            onClick={() => navigate("/cart")}
            className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600"
          >
            View Cart 🛒
          </button>
        </div>
      </div>
    </div>
  );
}

export default HomePage;