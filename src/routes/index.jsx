// ─── App Routes ───────────────────────────────────────────────────────────────
import { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Loader from "../components/common/Loader";
import { useAuth } from "../context/AuthContext";

import Home from "../pages/Home";
import ProductDetails from "../pages/Menu/ProductDetails";
import Cart from "../pages/cart/Cart";
import Checkout from "../pages/checkout/Checkout";
import OrderSuccess from "../pages/order/OrderSuccess";

import MyOrders from "../pages/Profile/MyOrders";
import OrderDetails from "../pages/Profile/OrderDetails";
import Profile from "../pages/Profile/Profile";

import Reservation from "../pages/Reservation/Reservation";
import Reservations from "../pages/Profile/Reservations";
import Addresses from "../pages/Profile/Addresses";
import Deals from "../pages/Deals/Deals"

import NotFound from "../pages/NotFound";
import Gallery from "../pages/Gallery/Gallery";
import Contact from "../pages/Contact";

// Lazy load all other pages
const Menu = lazy(() => import("../pages/Menu"));
const About = lazy(() => import("../pages/About/About"));


const Login = lazy(() => import("../pages/Auth/Login"));
const Register = lazy(() => import("../pages/Auth/Register"));
const ForgotPassword = lazy(() => import("../pages/Auth/ForgotPassword"));

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? children : <Navigate to="/login" replace />;
}

function AuthRoute({ children }) {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <Navigate to="/profile" replace /> : children;
}

export default function AppRoutes() {
  return (
    <Suspense fallback={<Loader fullPage />}>
      <Routes>
        <Route element={<MainLayout />}>
          {/* Public */}
          <Route index element={<Home />} />
          <Route path="menu" element={<Menu />} />
          <Route path="/menu/:id" element={<ProductDetails />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/profile/orders" element={<MyOrders />} />
          <Route path="/order-success" element={<OrderSuccess />} />
          <Route path="/order-success" element={<OrderSuccess />} />
          <Route path="/Deals" element={<Deals />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="Reservation" element={<Reservation />} />
                  
  

          <Route path="about" element={<About />} />

          <Route path="gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/cart" element={<Cart />} />

          {/* Auth pages */}
          <Route
            path="login"
            element={
              <AuthRoute>
                <Login />
              </AuthRoute>
            }
          />
          <Route
            path="register"
            element={
              <AuthRoute>
                <Register />
              </AuthRoute>
            }
          />
          <Route
            path="forgot-password"
            element={
              <AuthRoute>
                <ForgotPassword />
              </AuthRoute>
            }
          />

          {/* Protected profile */}
          <Route
            path="profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
          <Route
            path="profile/orders"
            element={
              <ProtectedRoute>
                <MyOrders />
              </ProtectedRoute>
            }
          />
          <Route
            path="profile/orders/:id"
            element={
              <ProtectedRoute>
                <OrderDetails />
              </ProtectedRoute>
            }
          />
          <Route
            path="profile/reservations"
            element={
              <ProtectedRoute>
                <Reservations />
              </ProtectedRoute>
            }
          />
       
          <Route
            path="profile/addresses"
            element={
              <ProtectedRoute>
                <Addresses />
              </ProtectedRoute>
            }
          />

          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
