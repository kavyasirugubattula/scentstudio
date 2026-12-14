import { Link, useNavigate } from "react-router-dom";

import {
  UserRound,
  Package,
  Heart,
  ShoppingBag,
  LogOut,
  Mail,
  Phone,
  ShieldCheck,
  ChevronRight,
  LayoutDashboard,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import "../styles/profile.css";

function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const name = user?.name || user?.fullName || user?.username || "Customer";

  const email = user?.email || "Email not available";

  const phone = user?.phone || user?.mobile || user?.contact || "";

  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join("");

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <main className="customer-profile">
      {/* PAGE HEADER */}
      <div className="account-page-header">
        <div>
          <p className="account-breadcrumb">
            HOME <span>/</span> MY ACCOUNT
          </p>

          <h1>My Account</h1>

          <p className="account-header-description">
            Manage your personal information and shopping activity.
          </p>
        </div>

        <Link to="/shop" className="account-continue-shopping">
          <ShoppingBag size={16} />
          Continue Shopping
        </Link>
      </div>

      {/* ACCOUNT LAYOUT */}
      <div className="account-layout">
        {/* LEFT SIDEBAR */}
        <aside className="account-sidebar">
          <div className="account-user-card">
            <div className="account-avatar">
              {initials || <UserRound size={29} />}
            </div>

            <div className="account-user-details">
              <h2>{name}</h2>
              <p>{email}</p>
            </div>

            <span className="account-member-status">
              <ShieldCheck size={14} />
              Customer Account
            </span>
          </div>

          <div className="account-sidebar-divider"></div>

          <p className="account-menu-label">ACCOUNT MENU</p>

          <nav className="account-navigation">
            <Link to="/profile" className="account-nav-item active">
              <LayoutDashboard size={18} />
              <span>Account Overview</span>
              <ChevronRight size={16} />
            </Link>

            <Link to="/my-orders" className="account-nav-item">
              <Package size={18} />
              <span>My Orders</span>
              <ChevronRight size={16} />
            </Link>

            <Link to="/wishlist" className="account-nav-item">
              <Heart size={18} />
              <span>My Wishlist</span>
              <ChevronRight size={16} />
            </Link>
          </nav>

          <div className="account-sidebar-divider"></div>

          <button
            type="button"
            className="account-signout"
            onClick={handleLogout}
          >
            <LogOut size={18} />
            Sign Out
          </button>
        </aside>

        {/* RIGHT CONTENT */}
        <section className="account-main">
          {/* WELCOME */}
          <div className="account-welcome">
            <div>
              <p className="account-section-kicker">YOUR SCENTSTUDIO ACCOUNT</p>

              <h2>Hello, {name.split(" ")[0]}!</h2>

              <p>
                Welcome to your personal account. Here you can manage your
                details and keep track of your favourite fragrances.
              </p>
            </div>

            <div className="account-welcome-icon">
              <UserRound size={32} strokeWidth={1.3} />
            </div>
          </div>

          {/* SHOPPING ACTIVITY */}
          <div className="account-shopping-activity">
            <p className="account-section-kicker">YOUR SHOPPING JOURNEY</p>

            <h3>Your fragrance journey starts here.</h3>

            <p>
              Explore our collection and find fragrances that match your
              personality, mood and special moments.
            </p>

            <Link to="/shop" className="account-activity-link">
              Discover Fragrances
              <ChevronRight size={17} />
            </Link>
          </div>

          {/* PERSONAL INFORMATION */}
          <div className="account-information-section">
            <div className="account-content-heading">
              <div>
                <p className="account-section-kicker">ACCOUNT DETAILS</p>

                <h3>Personal Information</h3>
              </div>

              <span className="account-information-icon">
                <UserRound size={19} />
              </span>
            </div>

            <div className="account-information-card">
              <div className="account-information-row">
                <div className="account-information-label">
                  <UserRound size={17} />
                  <span>Full Name</span>
                </div>

                <strong>{name}</strong>
              </div>

              <div className="account-information-row">
                <div className="account-information-label">
                  <Mail size={17} />
                  <span>Email Address</span>
                </div>

                <strong>{email}</strong>
              </div>

              {phone && (
                <div className="account-information-row">
                  <div className="account-information-label">
                    <Phone size={17} />
                    <span>Phone Number</span>
                  </div>

                  <strong>{phone}</strong>
                </div>
              )}
            </div>

            <p className="account-information-note">
              <ShieldCheck size={15} />
              Your account information is displayed securely.
            </p>
          </div>

          {/* DISCOVER COLLECTION */}
          <div className="account-shopping-banner">
            <div>
              <p>LOOKING FOR SOMETHING SPECIAL?</p>

              <h3>Discover your next signature scent.</h3>

              <Link to="/shop">
                Explore Collection
                <ChevronRight size={16} />
              </Link>
            </div>

            <ShoppingBag size={42} strokeWidth={1.1} />
          </div>
        </section>
      </div>
    </main>
  );
}

export default Profile;
