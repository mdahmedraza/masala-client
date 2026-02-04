import React, { useState, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";
import ProductGrid from "./components/ProductGrid";
import Bottombar from "./components/Bottombar";
import ProductDetails from "./components/ProductDetails";

import SignupPage from "./pages/SignupPage";
import OtpPage from "./pages/OtpPage";
import SetPassword from "./pages/SetPassword";
import Login from './pages/Login';

import Wishlist from "./pages/Wishlist";
import Cart from "./pages/Cart";
import CartProductDetails from './components/CartProductDetails';
import CartAddress from './components/CartAddress';
import CartPayment from "./components/CartPayment";
import CartSummary from './components/CartSummary';


import Orders from "./pages/Orders";
import AccountPage from "./pages/AccountPage";
import Buy from './pages/Buy';
import About from "./pages/AboutPage";

import RequireAuth from "./auth/RequireAuth";

function App() {
  const location = useLocation();

  // 👇 Hide navbar and bottom bar on these routes
  const noLayoutRoutes = ["/signup", "/otp", "/set-password", "/login", "/cart", "/cart/address", "/cart/payment", "/cart/summary", "/wishlist", '/buy', '/account', '/about', '/set-password', '/orders'];
  const hideLayout = noLayoutRoutes.includes(location.pathname);

  // 👇 Detect mobile view
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    // Trigger once on mount to ensure correct initial state
    handleResize();

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div>
      {/* ✅ Navbar only for mobile and when layout is visible */}
      {!hideLayout && <Navbar />}

      <Routes>
        <Route path="/" element={<ProductGrid />} />
        <Route path="/product/123" element={<ProductDetails />} />
        {/* <Route path="/product/:id" element={<ProductDetails2 />} /> */}
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/otp" element={<OtpPage />} />
        <Route path="/set-password" element={<SetPassword />} />
        <Route path="/login" element={<Login />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route element={<RequireAuth allowedRoles={["USER", "ADMIN"]} />}>
        {/* <Route path="/cart" element={<Cart />} /> */}
        <Route path="/cart" element={<Cart />}>
          <Route index element={<CartProductDetails />} />
          <Route path="address" element={<CartAddress />} />
          <Route path="payment" element={<CartPayment />} />
          <Route path="summary" element={<CartSummary />} />
        </Route>
        <Route path="/orders" element={<Orders />} />
        <Route path="/account" element={<AccountPage />} />
        <Route path="/buy" element={<Buy />} />
        <Route path="/about" element={<About />} />
        </Route>
      </Routes>

      {/* ✅ Bottom bar only visible on mobile */}
      {!hideLayout && isMobile && <Bottombar />}
    </div>
  );
}

export default App;
