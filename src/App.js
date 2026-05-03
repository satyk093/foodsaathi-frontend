import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import { ToastProvider } from "./context/ToastContext";

import HomePage from "./pages/Home/HomePage";
import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";
import FoodPage from "./pages/Food/FoodPage";
import CartPage from "./pages/Cart/CartPage";
import OrderPage from "./pages/Order/OrderPage";
import OrderHistory from "./pages/Order/OrderHistory";
import DonationPage from "./pages/Donation/DonationPage";
import VolunteerPage from "./pages/Volunteer/VolunteerPage";
import NGOPage from "./pages/NGO/NGOPage";
import EcommercePage from "./pages/Ecommerce/EcommercePage";

function App() {
  const [cart, setCart] = useState([]);

  // Load cart from localStorage on app start
  useEffect(() => {
    const storedCart = localStorage.getItem("cart");
    if (storedCart) {
      setCart(JSON.parse(storedCart));
    }
  }, []);

  return (
    <BrowserRouter>
      <ToastProvider>
        <Routes>
          <Route path="/" element={<EcommercePage />} />
          <Route path="/ecommerce" element={<EcommercePage />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/food" element={<FoodPage setCart={setCart} />} />
          <Route path="/cart" element={<CartPage cart={cart} setCart={setCart} />} />
          <Route path="/order" element={<OrderPage cart={cart} setCart={setCart} />} />
          <Route path="/orders" element={<OrderHistory />} />
          <Route path="/donate" element={<DonationPage />} />
          <Route path="/volunteer" element={<VolunteerPage />} />
          <Route path="/ngo" element={<NGOPage />} />
        </Routes>
      </ToastProvider>
    </BrowserRouter>
  );
}

export default App;
