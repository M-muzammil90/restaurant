// ─── App Routes ───────────────────────────────────────────────────────────────
import { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Loader from "../components/common/Loader";
import { useAuth } from "../context/AuthContext";

// Eager load Home (critical path)
import Home from "../pages/Home";
import ProductDetails from "../pages/Menu/ProductDetails";
import Cart from "../pages/cart/Cart";
import Checkout from "../pages/checkout/Checkout";
import OrderSuccess from "../pages/order/OrderSuccess";
import MyOrders from "../pages/Profile/MyOrders";

// Lazy load all other pages
const Menu = lazy(() => import("../pages/Menu"));
const Deals = lazy(() => import("../pages/Deals"));
const About = lazy(() => import("../pages/About"));
const Locations = lazy(() => import("../pages/Locations"));
const Gallery = lazy(() => import("../pages/Gallery"));
const Reservation = lazy(() => import("../pages/Reservation"));

const TrackOrder = lazy(() => import("../pages/TrackOrder"));
const Contact = lazy(() => import("../pages/Contact"));

const Login = lazy(() => import("../pages/Auth/Login"));
const Register = lazy(() => import("../pages/Auth/Register"));
const ForgotPassword = lazy(() => import("../pages/Auth/ForgotPassword"));

const Profile = lazy(() => import("../pages/Profile"));
const MyOrders = lazy(() => import("../pages/Profile/MyOrders"));
const OrderDetails = lazy(() => import("../pages/Profile/OrderDetails"));
const Reservations = lazy(() => import("../pages/Profile/Reservations"));
const Wishlist = lazy(() => import("../pages/Profile/Wishlist"));
const Addresses = lazy(() => import("../pages/Profile/Addresses"));
const NotFound = lazy(() => import("../pages/NotFound"));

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
          <Route path="deals" element={<Deals />} />
          <Route path="about" element={<About />} />
          <Route path="locations" element={<Locations />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="reservation" element={<Reservation />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="track-order/:id" element={<TrackOrder />} />
          <Route path="contact" element={<Contact />} />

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
            path="profile/wishlist"
            element={
              <ProtectedRoute>
                <Wishlist />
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
