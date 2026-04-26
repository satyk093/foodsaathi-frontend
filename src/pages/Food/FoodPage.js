import React, { useState, useEffect } from "react";
import Navbar from "../../components/common/Navbar";
import { useNavigate } from "react-router-dom";

function FoodPage({ setCart }) {
  const [foods, setFoods] = useState([]);
  const navigate = useNavigate();

  // 🔒 Protected Route
  useEffect(() => {
    const user = localStorage.getItem("user");
    if (!user) {
      navigate("/login");
    }
  }, [navigate]);

  // 🍱 Food Data
  useEffect(() => {
    setFoods([
      "Litti Chokha",
      "Dosa",
      "Chole Bhature",
      "Paneer Butter Masala",
      "Biryani",
      "Pizza"
    ]);
  }, []);

  return (
    <div>
      <Navbar />

      <h2 className="text-center text-3xl font-bold mt-6">
        Food Menu 🍱
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
        {foods.map((food, index) => (
          <div
            key={index}
            className="border rounded-lg shadow-lg p-4 text-center hover:shadow-xl transition"
          >
            <h3 className="text-xl font-semibold mb-2">{food}</h3>

            <p className="text-gray-500 mb-3">
              Delicious & Fresh 😋
            </p>

            <button
              onClick={() => setCart(prev => [...prev, food])}
              className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
            >
              Add to Cart 🛒
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default FoodPage;