import React, { useState } from "react";
import Navbar from "../../components/common/Navbar";
import { useNavigate } from "react-router-dom";
import { restaurants, donationCampaigns } from "../../data/mockData";

function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="bg-gray-50 min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-orange-500 to-orange-400 text-white py-16 px-6 text-center">
        <h1 className="text-5xl font-bold mb-3">Welcome to FoodSaathi</h1>
        <p className="text-xl text-orange-100 mb-8">"No one sleeps hungry" - Delivering food and hope</p>
        
        <div className="flex flex-col md:flex-row justify-center gap-4">
          <button
            onClick={() => navigate("/food")}
            className="bg-white text-orange-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition"
          >
            Order Food Now 🍔
          </button>
          <button
            onClick={() => navigate("/donate")}
            className="bg-orange-700 text-white px-8 py-3 rounded-lg font-bold hover:bg-orange-800 transition"
          >
            Donate Food ❤️
          </button>
          <button
            onClick={() => navigate("/volunteer")}
            className="bg-orange-800 text-white px-8 py-3 rounded-lg font-bold hover:bg-orange-900 transition"
          >
            Become a Volunteer 🤝
          </button>
        </div>
      </div>

      {/* Featured Restaurants */}
      <section className="py-12 px-6 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-800 mb-8">Featured Restaurants</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {restaurants.map((restaurant) => (
            <div
              key={restaurant.id}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition cursor-pointer"
              onClick={() => navigate("/food")}
            >
              <div className="text-5xl mb-3">{restaurant.image}</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">{restaurant.name}</h3>
              <p className="text-gray-600 mb-3">{restaurant.cuisine}</p>
              
              <div className="flex justify-between items-center">
                <span className="text-yellow-500 font-semibold">★ {restaurant.rating}</span>
                <span className="text-gray-500 text-sm">{restaurant.deliveryTime}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Donation Campaigns */}
      <section className="py-12 px-6 bg-white max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-800 mb-8">Active Donation Campaigns</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {donationCampaigns.map((campaign) => (
            <div
              key={campaign.id}
              className="bg-gray-50 rounded-lg shadow-md p-6 hover:shadow-lg transition"
            >
              <div className="text-5xl mb-3">{campaign.image}</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">{campaign.title}</h3>
              <p className="text-gray-600 mb-4">{campaign.description}</p>
              
              {/* Progress Bar */}
              <div className="mb-3">
                <div className="flex justify-between mb-1">
                  <span className="text-sm text-gray-500">Progress</span>
                  <span className="text-sm font-semibold text-orange-600">
                    {campaign.raised}/{campaign.goal} meals
                  </span>
                </div>
                <div className="w-full bg-gray-300 rounded-full h-3">
                  <div
                    className="bg-orange-500 h-3 rounded-full transition-all"
                    style={{ width: `${(campaign.raised / campaign.goal) * 100}%` }}
                  ></div>
                </div>
              </div>
              
              <p className="text-sm text-gray-500 mb-4">{campaign.location}</p>
              
              <button
                onClick={() => navigate("/donate")}
                className="w-full bg-orange-500 text-white py-2 rounded-lg font-semibold hover:bg-orange-600 transition"
              >
                Contribute
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Why FoodSaathi Section */}
      <section className="py-12 px-6 bg-orange-50 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Why FoodSaathi?</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="text-5xl mb-3">🚀</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Fast Delivery</h3>
            <p className="text-gray-600">Get your food delivered in 30 minutes or less</p>
          </div>
          
          <div className="text-center">
            <div className="text-5xl mb-3">❤️</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Give Back</h3>
            <p className="text-gray-600">Every order helps feed someone in need</p>
          </div>
          
          <div className="text-center">
            <div className="text-5xl mb-3">🌟</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Quality Assured</h3>
            <p className="text-gray-600">Top-rated restaurants and verified donations</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-gray-300 py-8 px-6 text-center mt-12">
        <p>&copy; 2024 FoodSaathi. No one sleeps hungry.</p>
      </footer>
    </div>
  );
}

export default HomePage;
