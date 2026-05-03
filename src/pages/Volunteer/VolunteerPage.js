import React, { useState } from "react";
import Navbar from "../../components/common/Navbar";
import { volunteerRequests } from "../../data/mockData";

function VolunteerPage() {
  const [volunteers, setVolunteers] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    availability: "",
    experience: ""
  });
  const [showForm, setShowForm] = useState(false);
  const [acceptedRequests, setAcceptedRequests] = useState([]);
  const [successMessage, setSuccessMessage] = useState("");

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSignup = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.phone || !formData.location) {
      alert("Please fill all required fields");
      return;
    }

    const newVolunteer = {
      id: volunteers.length + 1,
      ...formData,
      joinDate: new Date().toLocaleDateString(),
      status: "Active"
    };

    setVolunteers([...volunteers, newVolunteer]);
    setSuccessMessage("Thank you for signing up as a volunteer! We'll contact you soon.");
    setFormData({
      name: "",
      email: "",
      phone: "",
      location: "",
      availability: "",
      experience: ""
    });
    setShowForm(false);

    setTimeout(() => setSuccessMessage(""), 3000);
  };

  const handleAcceptRequest = (requestId) => {
    if (!acceptedRequests.includes(requestId)) {
      setAcceptedRequests([...acceptedRequests, requestId]);
      setSuccessMessage("Thank you! You've accepted this volunteer opportunity.");
      setTimeout(() => setSuccessMessage(""), 3000);
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-purple-600 to-purple-500 text-white py-12 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl font-bold mb-3">Make a Difference Today</h1>
          <p className="text-purple-100 text-lg">Join our volunteer network and help feed those in need</p>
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
          {/* Signup Form */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-20">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Become a Volunteer</h2>

              {!showForm ? (
                <button
                  onClick={() => setShowForm(true)}
                  className="w-full bg-purple-600 text-white py-3 rounded-lg font-bold hover:bg-purple-700 transition mb-4"
                >
                  Sign Up Now
                </button>
              ) : (
                <form onSubmit={handleSignup} className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Your name"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="your@email.com"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Phone *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="Your phone"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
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
                      placeholder="City/Area"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Availability
                    </label>
                    <select
                      name="availability"
                      value={formData.availability}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
                    >
                      <option value="">Select</option>
                      <option value="Weekdays">Weekdays</option>
                      <option value="Weekends">Weekends</option>
                      <option value="Flexible">Flexible</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Experience
                    </label>
                    <textarea
                      name="experience"
                      value={formData.experience}
                      onChange={handleInputChange}
                      placeholder="Tell us about your experience..."
                      rows="2"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
                    />
                  </div>

                  <div className="flex gap-3">
                    <button
                      type="submit"
                      className="flex-1 bg-purple-600 text-white py-2 rounded-lg font-bold hover:bg-purple-700 transition"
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

              {/* Impact Stats */}
              <div className="mt-8 space-y-4 p-4 bg-purple-50 rounded-lg">
                <h3 className="font-bold text-purple-800">Your Impact:</h3>
                <div className="text-sm text-purple-700 space-y-2">
                  <p>🤝 {volunteers.length} volunteers registered</p>
                  <p>✅ {acceptedRequests.length} requests accepted</p>
                  <p>❤️ Together making a difference</p>
                </div>
              </div>
            </div>
          </div>

          {/* Requests and Volunteers */}
          <div className="lg:col-span-2 space-y-8">
            {/* Registered Volunteers */}
            {volunteers.length > 0 && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Your Profile</h2>
                <div className="space-y-4">
                  {volunteers.map((volunteer) => (
                    <div
                      key={volunteer.id}
                      className="border-l-4 border-purple-500 bg-purple-50 p-4 rounded-lg"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="font-bold text-gray-800">{volunteer.name}</h3>
                          <p className="text-sm text-gray-600">{volunteer.email}</p>
                        </div>
                        <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                          {volunteer.status}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-1">
                        <span className="font-semibold">Location:</span> {volunteer.location}
                      </p>
                      <p className="text-sm text-gray-600 mb-1">
                        <span className="font-semibold">Availability:</span> {volunteer.availability}
                      </p>
                      <p className="text-xs text-gray-500">Joined: {volunteer.joinDate}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Volunteer Requests */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Volunteer Opportunities</h2>
              <div className="space-y-6">
                {volunteerRequests.map((request) => (
                  <div key={request.id} className="pb-6 border-b last:border-b-0">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="text-xl font-bold text-gray-800">{request.description}</h3>
                        <p className="text-gray-600 text-sm mt-1">📍 {request.location}</p>
                      </div>
                      <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-semibold">
                        {request.volunteers_needed} spots
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div className="bg-gray-50 p-3 rounded-lg">
                        <p className="text-xs text-gray-500">Date</p>
                        <p className="text-sm font-semibold text-gray-800">📅 {request.date}</p>
                      </div>
                      <div className="bg-gray-50 p-3 rounded-lg">
                        <p className="text-xs text-gray-500">Volunteers Needed</p>
                        <p className="text-sm font-semibold text-gray-800">👥 {request.volunteers_needed}</p>
                      </div>
                    </div>

                    <button
                      onClick={() => handleAcceptRequest(request.id)}
                      disabled={acceptedRequests.includes(request.id)}
                      className={`w-full py-2 rounded-lg font-bold transition ${
                        acceptedRequests.includes(request.id)
                          ? "bg-green-100 text-green-700 cursor-not-allowed"
                          : "bg-purple-600 text-white hover:bg-purple-700"
                      }`}
                    >
                      {acceptedRequests.includes(request.id) ? "✓ Accepted" : "Accept Request"}
                    </button>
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

export default VolunteerPage;
