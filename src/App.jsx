import { Routes, Route, Navigate, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AdminNavbar from "./admin/AdminNavbar";

import Home from "./pages/Home";
import Shop from "./pages/Shop";
import About from "./pages/About";
import ShopByMood from "./pages/ShopByMood";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import MyOrders from "./pages/MyOrders";
import Wishlist from "./pages/Wishlist";
import Profile from "./pages/Profile";

import Login from "./pages/Login";
import Register from "./pages/Register";

import AdminDashboard from "./admin/AdminDashboard";
import ManageProducts from "./admin/ManageProducts";
import ManageOrders from "./admin/ManageOrders";
import ManageUsers from "./admin/ManageUsers";
import ManageStock from "./admin/ManageStock";
import ManageReviews from "./admin/ManageReviews";

import { useAuth } from "./context/AuthContext";

function ProtectedRoute({ children }) {
  const { user } = useAuth();

  return user ? children : <Navigate to="/login" replace />;
}

function AdminProtectedRoute({ children }) {
  const admin = localStorage.getItem("scentstudioAdmin");

  return admin ? children : <Navigate to="/login" replace />;
}

function HomeRoute() {
  const { user } = useAuth();
  const admin = localStorage.getItem("scentstudioAdmin");

  if (user) {
    return <Home />;
  }

  if (admin) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  return <Navigate to="/login" replace />;
}

function App() {
  const location = useLocation();

  const isAuthPage =
    location.pathname === "/login" || location.pathname === "/register";

  const isAdminPage = location.pathname.startsWith("/admin");

  const isAdminAuthenticated = Boolean(
    localStorage.getItem("scentstudioAdmin"),
  );

  return (
    <>
      {!isAuthPage && !isAdminPage && <Navbar />}

      {isAdminPage && isAdminAuthenticated && <AdminNavbar />}

      <div className="page-transition">
        <Routes>
          {/* Common Login */}

          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route
            path="/admin/login"
            element={<Navigate to="/login" replace />}
          />

          {/* Admin Routes */}

          <Route
            path="/admin/dashboard"
            element={
              <AdminProtectedRoute>
                <AdminDashboard />
              </AdminProtectedRoute>
            }
          />

          <Route
            path="/admin/products"
            element={
              <AdminProtectedRoute>
                <ManageProducts />
              </AdminProtectedRoute>
            }
          />

          <Route
            path="/admin/orders"
            element={
              <AdminProtectedRoute>
                <ManageOrders />
              </AdminProtectedRoute>
            }
          />

          <Route
            path="/admin/users"
            element={
              <AdminProtectedRoute>
                <ManageUsers />
              </AdminProtectedRoute>
            }
          />

          <Route
            path="/admin/stock"
            element={
              <AdminProtectedRoute>
                <ManageStock />
              </AdminProtectedRoute>
            }
          />

          <Route
            path="/admin/reviews"
            element={
              <AdminProtectedRoute>
                <ManageReviews />
              </AdminProtectedRoute>
            }
          />

          {/* Home Page */}

          <Route path="/" element={<HomeRoute />} />

          {/* Public Store Pages */}

          <Route path="/shop" element={<Shop />} />
          <Route path="/shop-by-mood" element={<ShopByMood />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/about" element={<About />} />

          {/* Customer Protected Pages */}

          <Route
            path="/wishlist"
            element={
              <ProtectedRoute>
                <Wishlist />
              </ProtectedRoute>
            }
          />

          <Route
            path="/cart"
            element={
              <ProtectedRoute>
                <Cart />
              </ProtectedRoute>
            }
          />

          <Route
            path="/checkout"
            element={
              <ProtectedRoute>
                <Checkout />
              </ProtectedRoute>
            }
          />

          <Route
            path="/my-orders"
            element={
              <ProtectedRoute>
                <MyOrders />
              </ProtectedRoute>
            }
          />

          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>

      {!isAuthPage && !isAdminPage && <Footer />}
    </>
  );
}

export default App;
