import React from "react";
import Navbar from "../../components/common/Navbar";
import API from "../../services/api";

function OrderPage({ cart, setCart }) {

  const handleOrder = async () => {
    const user = JSON.parse(localStorage.getItem("user"));

    try {
      await API.post("/order", {
        email: user.email,
        items: cart
      });

      alert("Order Placed Successfully 🎉");
      setCart([]);

    } catch (err) {
      alert("Order Failed ❌");
    }
  };

  return (
    <div>
      <Navbar />

      <h2 className="text-3xl font-bold text-center mt-6">
        Order Summary 📦
      </h2>

      {cart.length === 0 ? (
        <p className="text-center mt-6 text-gray-500">
          No items in cart ❌
        </p>
      ) : (
        <div className="max-w-3xl mx-auto mt-6">

          {/* Items List */}
          {cart.map((item, index) => (
            <div
              key={index}
              className="bg-white shadow-md p-4 mb-3 rounded-lg"
            >
              {item}
            </div>
          ))}

          {/* Total Box */}
          <div className="bg-gray-100 p-4 mt-6 rounded-lg shadow text-center">
            <h3 className="text-xl font-semibold">
              Total Items: {cart.length}
            </h3>

            <button
              onClick={handleOrder}
              className="mt-4 bg-green-500 text-white px-6 py-2 rounded hover:bg-green-600"
            >
              Confirm Order 🚀
            </button>
          </div>

        </div>
      )}
    </div>
  );
}

export default OrderPage;