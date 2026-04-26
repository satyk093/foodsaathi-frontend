import React from "react";
import Navbar from "../../components/common/Navbar";

function CartPage({ cart, setCart }) {

  const removeItem = (index) => {
    const updated = cart.filter((_, i) => i !== index);
    setCart(updated);
  };

  return (
    <div>
      <Navbar />

      <h2 className="text-3xl font-bold text-center mt-6">
        Your Cart 🛒
      </h2>

      {cart.length === 0 ? (
        <p className="text-center mt-6 text-gray-500">
          Cart is empty ❌
        </p>
      ) : (
        <div className="max-w-3xl mx-auto mt-6">
          
          {cart.map((item, index) => (
            <div
              key={index}
              className="flex justify-between items-center bg-white shadow-md p-4 mb-3 rounded-lg"
            >
              <span className="text-lg">{item}</span>

              <button
                onClick={() => removeItem(index)}
                className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
              >
                Remove ❌
              </button>
            </div>
          ))}

          {/* Total Box */}
          <div className="bg-gray-100 p-4 mt-6 rounded-lg shadow">
            <h3 className="text-xl font-semibold">
              Total Items: {cart.length}
            </h3>

            <button
              onClick={() => window.location.href = "/order"}
              className="mt-4 bg-green-500 text-white px-6 py-2 rounded hover:bg-green-600"
            >
              Place Order 🚀
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default CartPage;