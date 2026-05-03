import React, { useState } from "react";
import Navbar from "../../components/common/Navbar";
import { donationCampaigns } from "../../data/mockData";

function DonationPage() {
  const [donations, setDonations] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    location: "",
    foodType: "",
    quantity: "",
    description: ""
  });
  const [showForm, setShowForm] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmitDonation = (e) => {
    e.preventDefault();

    // Validate form
    if (!formData.name || !formData.location || !formData.foodType || !formData.quantity) {
      alert("Please fill all required fields");
      return;
    }

    // Add donation
    const newDonation = {
      id: donations.length + 1,
      ...formData,
      date: new Date().toLocaleDateString(),
      status: "Pending"
    };

    setDonations([...donations, newDonation]);
    setSuccessMessage("Thank you! Your donation has been submitted successfully.");
    setFormData({
      name: "",
      location: "",
      foodType: "",
      quantity: "",
      description: ""
    });
    setShowForm(false);

    setTimeout(() => setSuccessMessage(""), 3000);
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-red-500 to-red-400 text-white py-12 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl font-bold mb-3">Share the Gift of Food</h1>
          <p className="text-red-100 text-lg">Help feed those in need by donating food</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Success Message */}
        {successMessage && (
          <div className="mb-6 bg-green-50 border border-green-200 text-green-700 px-6 py-4 rounded-lg">
            <p className="font-semibold">{successMessage}</p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Donation Form */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-20">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Donate Food</h2>

              {!showForm ? (
                <button
                  onClick={() => setShowForm(true)}
                  className="w-full bg-red-500 text-white py-3 rounded-lg font-bold hover:bg-red-600 transition mb-4"
                >
                  Start Donation Form
                </button>
              ) : (
                <form onSubmit={handleSubmitDonation} className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Enter your name"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 transition"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Location *
                    </label>
                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleInputChange}
                      placeholder="Pickup location"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 transition"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Food Type *
                    </label>
                    <select
                      name="foodType"
                      value={formData.foodType}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 transition"
                      required
                    >
                      <option value="">Select type</option>
                      <option value="Cooked Meals">Cooked Meals</option>
                      <option value="Raw Ingredients">Raw Ingredients</option>
                      <option value="Fruits & Vegetables">Fruits & Vegetables</option>
                      <option value="Bakery">Bakery</option>
                      <option value="Beverages">Beverages</option>
                      <option value="Snacks">Snacks</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Quantity *
                    </label>
                    <input
                      type="text"
                      name="quantity"
                      value={formData.quantity}
                      onChange={handleInputChange}
                      placeholder="e.g., 10 kg, 50 portions"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 transition"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Description
                    </label>
                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleInputChange}
                      placeholder="Any special details..."
                      rows="3"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 transition"
                    />
                  </div>

                  <div className="flex gap-3">
                    <button
                      type="submit"
                      className="flex-1 bg-red-500 text-white py-2 rounded-lg font-bold hover:bg-red-600 transition"
                    >
                      Submit
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowForm(false)}
                      className="flex-1 border border-gray-300 text-gray-700 py-2 rounded-lg font-bold hover:bg-gray-50 transition"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              {/* Tips */}
              <div className="mt-8 p-4 bg-red-50 rounded-lg border border-red-200">
                <h3 className="font-bold text-red-800 mb-2">Tips:</h3>
                <ul className="text-sm text-red-700 space-y-1">
                  <li>• Ensure food is fresh and edible</li>
                  <li>• Provide accurate location</li>
                  <li>• Update delivery status regularly</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Donation Campaigns and Your Donations */}
          <div className="lg:col-span-2 space-y-8">
            {/* Your Donations */}
            {donations.length > 0 && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Your Donations</h2>
                <div className="space-y-4">
                  {donations.map((donation) => (
                    <div
                      key={donation.id}
                      className="border-l-4 border-red-500 bg-red-50 p-4 rounded-lg"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="font-bold text-gray-800">{donation.name}</h3>
                          <p className="text-sm text-gray-600">{donation.foodType}</p>
                        </div>
                        <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-semibold">
                          {donation.status}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">
                        <span className="font-semibold">Location:</span> {donation.location}
                      </p>
                      <p className="text-sm text-gray-600 mb-2">
                        <span className="font-semibold">Quantity:</span> {donation.quantity}
                      </p>
                      <p className="text-xs text-gray-500">Submitted: {donation.date}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Active Donation Campaigns */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Active Campaigns</h2>
              <div className="space-y-6">
                {donationCampaigns.map((campaign) => (
                  <div key={campaign.id} className="pb-6 border-b last:border-b-0">
                    <div className="flex items-start gap-4">
                      <span className="text-4xl">{campaign.image}</span>
                      <div className="flex-grow">
                        <h3 className="text-xl font-bold text-gray-800 mb-1">{campaign.title}</h3>
                        <p className="text-gray-600 mb-3">{campaign.description}</p>
                        <p className="text-sm text-gray-500 mb-3">{campaign.location}</p>

                        {/* Progress Bar */}
                        <div className="mb-3">
                          <div className="flex justify-between mb-1 text-sm">
                            <span className="text-gray-500">Progress</span>
                            <span className="font-semibold text-red-600">
                              {campaign.raised}/{campaign.goal} meals
                            </span>
                          </div>
                          <div className="w-full bg-gray-300 rounded-full h-2">
                            <div
                              className="bg-red-500 h-2 rounded-full transition-all"
                              style={{ width: `${(campaign.raised / campaign.goal) * 100}%` }}
                            ></div>
                          </div>
                        </div>

                        <button className="text-red-600 font-semibold hover:text-red-700 transition">
                          Learn More →
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DonationPage;
