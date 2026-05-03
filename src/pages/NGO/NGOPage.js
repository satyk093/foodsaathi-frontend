import React, { useState } from "react";
import Navbar from "../../components/common/Navbar";
import { ngoRequests } from "../../data/mockData";

function NGOPage() {
  const [requests, setRequests] = useState(ngoRequests);
  const [acceptedRequests, setAcceptedRequests] = useState([]);
  const [filter, setFilter] = useState("All");
  const [successMessage, setSuccessMessage] = useState("");

  const handleAcceptRequest = (requestId) => {
    if (!acceptedRequests.includes(requestId)) {
      setAcceptedRequests([...acceptedRequests, requestId]);
      setSuccessMessage("Request accepted! You will be contacted with pickup details.");
      
      // Update request status
      setRequests(requests.map(req => 
        req.id === requestId ? { ...req, status: "Accepted" } : req
      ));

      setTimeout(() => setSuccessMessage(""), 3000);
    }
  };

  const handleDeclineRequest = (requestId) => {
    setRequests(requests.map(req => 
      req.id === requestId ? { ...req, status: "Declined" } : req
    ));
  };

  const getFilteredRequests = () => {
    if (filter === "All") {
      return requests.filter(req => req.status !== "Declined");
    }
    return requests.filter(req => req.urgency === filter && req.status !== "Declined");
  };

  const urgencyColor = (urgency) => {
    switch (urgency) {
      case "High":
        return "bg-red-100 text-red-800";
      case "Medium":
        return "bg-yellow-100 text-yellow-800";
      case "Low":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-500 text-white py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-3">Food Requests from NGOs</h1>
          <p className="text-blue-100 text-lg">Help organizations feed vulnerable communities</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Success Message */}
        {successMessage && (
          <div className="mb-6 bg-green-50 border border-green-200 text-green-700 px-6 py-4 rounded-lg">
            <p className="font-semibold">{successMessage}</p>
          </div>
        )}

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <p className="text-3xl mb-2">📋</p>
            <p className="text-gray-600 text-sm">Total Requests</p>
            <p className="text-2xl font-bold text-gray-800">{requests.length}</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <p className="text-3xl mb-2">⏰</p>
            <p className="text-gray-600 text-sm">Urgent Requests</p>
            <p className="text-2xl font-bold text-red-600">{requests.filter(r => r.urgency === "High").length}</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <p className="text-3xl mb-2">✅</p>
            <p className="text-gray-600 text-sm">Accepted</p>
            <p className="text-2xl font-bold text-green-600">{acceptedRequests.length}</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <p className="text-3xl mb-2">🍱</p>
            <p className="text-gray-600 text-sm">Food Portions Needed</p>
            <p className="text-2xl font-bold text-blue-600">
              {requests.reduce((sum, r) => {
                const portions = parseInt(r.quantity) || 0;
                return sum + portions;
              }, 0)}
            </p>
          </div>
        </div>

        {/* Filter Options */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Filter by Urgency</h2>
          <div className="flex flex-wrap gap-2">
            {["All", "High", "Medium", "Low"].map((option) => (
              <button
                key={option}
                onClick={() => setFilter(option)}
                className={`px-6 py-2 rounded-full font-semibold transition ${
                  filter === option
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        {/* Requests List */}
        <div className="space-y-6">
          {getFilteredRequests().length > 0 ? (
            getFilteredRequests().map((request) => (
              <div key={request.id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition overflow-hidden">
                {/* Top Border - Color based on urgency */}
                <div className={`h-1 ${urgencyColor(request.urgency)}`}></div>

                <div className="p-6">
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
                    <div className="mb-4 md:mb-0">
                      <h3 className="text-2xl font-bold text-gray-800">{request.ngo_name}</h3>
                      <p className="text-gray-600 text-sm mt-1">📍 {request.location}</p>
                    </div>
                    <span className={`px-4 py-2 rounded-full font-bold text-sm ${urgencyColor(request.urgency)}`}>
                      {request.urgency} Priority
                    </span>
                  </div>

                  {/* Request Details Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-gray-600 text-xs font-semibold mb-1">FOOD TYPE</p>
                      <p className="text-lg font-bold text-gray-800">{request.foodType}</p>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-gray-600 text-xs font-semibold mb-1">QUANTITY NEEDED</p>
                      <p className="text-lg font-bold text-gray-800">{request.quantity}</p>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-gray-600 text-xs font-semibold mb-1">REQUIRED BY</p>
                      <p className="text-lg font-bold text-gray-800">📅 {request.date}</p>
                    </div>
                  </div>

                  {/* Current Status */}
                  {request.status && request.status !== "Pending" && (
                    <div className={`mb-6 p-4 rounded-lg ${
                      request.status === "Accepted"
                        ? "bg-green-50 border border-green-200"
                        : "bg-red-50 border border-red-200"
                    }`}>
                      <p className={`font-semibold ${
                        request.status === "Accepted" ? "text-green-800" : "text-red-800"
                      }`}>
                        Status: {request.status}
                      </p>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    {!acceptedRequests.includes(request.id) && request.status !== "Declined" && (
                      <>
                        <button
                          onClick={() => handleAcceptRequest(request.id)}
                          className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg font-bold hover:bg-blue-700 transition"
                        >
                          Accept Request
                        </button>
                        <button
                          onClick={() => handleDeclineRequest(request.id)}
                          className="flex-1 border border-gray-300 text-gray-700 py-2 px-4 rounded-lg font-bold hover:bg-gray-50 transition"
                        >
                          Decline
                        </button>
                      </>
                    )}
                    {acceptedRequests.includes(request.id) && (
                      <button disabled className="flex-1 bg-green-100 text-green-700 py-2 px-4 rounded-lg font-bold cursor-not-allowed">
                        ✓ Accepted
                      </button>
                    )}
                    {request.status === "Declined" && (
                      <button disabled className="flex-1 bg-red-100 text-red-700 py-2 px-4 rounded-lg font-bold cursor-not-allowed">
                        ✗ Declined
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-16 bg-white rounded-lg shadow-md">
              <p className="text-4xl mb-4">🎉</p>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">No requests found</h3>
              <p className="text-gray-600">All current requests have been addressed. Thank you for your support!</p>
            </div>
          )}
        </div>

        {/* Information Section */}
        <div className="mt-12 bg-blue-50 border border-blue-200 rounded-lg p-8">
          <h2 className="text-2xl font-bold text-blue-800 mb-4">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <p className="text-3xl mb-3">1️⃣</p>
              <h3 className="font-bold text-blue-800 mb-2">Browse Requests</h3>
              <p className="text-blue-700">Check out the food requests from NGOs in your area</p>
            </div>
            <div>
              <p className="text-3xl mb-3">2️⃣</p>
              <h3 className="font-bold text-blue-800 mb-2">Accept & Arrange</h3>
              <p className="text-blue-700">Accept the request and coordinate pickup details</p>
            </div>
            <div>
              <p className="text-3xl mb-3">3️⃣</p>
              <h3 className="font-bold text-blue-800 mb-2">Make an Impact</h3>
              <p className="text-blue-700">Your donation helps feed vulnerable communities</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NGOPage;
