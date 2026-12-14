import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

import {
  Search,
  Heart,
  ShoppingBag,
  Menu,
  X,
  UserRound,
  Sparkles,
  Package,
  LogOut,
  ChevronDown,
  ArrowRight,
} from "lucide-react";

import { products } from "../pages/Shop";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);

  const navigate = useNavigate();

  const { cart } = useCart();
  const { wishlist } = useWishlist();
  const { user, logout } = useAuth();

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  const wishlistCount = wishlist.length;

  const filteredProducts = products.filter((product) =>
    `${product.name} ${product.brand} ${product.category}`
      .toLowerCase()
      .includes(search.trim().toLowerCase()),
  );

  const closeAll = () => {
    setMenuOpen(false);
    setSearchOpen(false);
    setAccountOpen(false);
  };

  const handleSearch = (e) => {
    e.preventDefault();

    if (!search.trim()) return;

    navigate(`/shop?search=${encodeURIComponent(search.trim())}`);

    setSearch("");
    closeAll();
  };

  const handleProductClick = (productId) => {
    navigate(`/product/${productId}`);
    setSearch("");
    closeAll();
  };

  const handleLogout = () => {
    logout();
    closeAll();
    navigate("/login", { replace: true });
  };

  const navClass = ({ isActive }) =>
    isActive ? "lux-nav-link selected" : "lux-nav-link";

  return (
    <header className="lux-navbar">
      <div className="lux-nav-container">
        {/* LOGO */}
        <Link to="/" className="lux-logo" onClick={closeAll}>
          <span className="lux-logo-icon">
            <Sparkles size={25} strokeWidth={1.4} />
          </span>

          <span className="lux-logo-text">
            <strong>SCENT</strong>
            <small>STUDIO</small>
          </span>
        </Link>

        {/* NAVIGATION */}
        <nav className={`lux-nav-links ${menuOpen ? "show-menu" : ""}`}>
          <NavLink to="/" end onClick={closeAll} className={navClass}>
            Home
          </NavLink>

          <NavLink to="/shop" onClick={closeAll} className={navClass}>
            Shop
          </NavLink>

          <NavLink to="/shop-by-mood" onClick={closeAll} className={navClass}>
            Shop by Mood
          </NavLink>

          <NavLink to="/about" onClick={closeAll} className={navClass}>
            About Us
          </NavLink>
        </nav>

        {/* RIGHT SIDE ACTIONS */}
        <div className="lux-nav-actions">
          {/* SEARCH */}
          <div className="lux-search-wrapper">
            <button
              type="button"
              className={`lux-icon-button ${searchOpen ? "active" : ""}`}
              aria-label="Search"
              onClick={() => {
                setSearchOpen(!searchOpen);
                setAccountOpen(false);
                setMenuOpen(false);
              }}
            >
              {searchOpen ? <X size={20} /> : <Search size={20} />}
            </button>

            {searchOpen && (
              <div className="lux-search-panel">
                <div className="lux-search-title">
                  <span>FIND YOUR FRAGRANCE</span>
                  <p>Search our collection</p>
                </div>

                <form onSubmit={handleSearch} className="lux-search-form">
                  <Search size={18} />

                  <input
                    type="text"
                    placeholder="Search perfumes, brands..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    autoFocus
                  />

                  {search && (
                    <button
                      type="button"
                      onClick={() => setSearch("")}
                      aria-label="Clear search"
                    >
                      <X size={17} />
                    </button>
                  )}
                </form>

                {search.trim() && (
                  <div className="lux-search-results">
                    {filteredProducts.length > 0 ? (
                      <>
                        <p className="lux-result-count">
                          {filteredProducts.length} fragrances found
                        </p>

                        {filteredProducts.slice(0, 5).map((product) => (
                          <button
                            type="button"
                            className="lux-result-item"
                            key={product.id}
                            onClick={() => handleProductClick(product.id)}
                          >
                            <img src={product.image} alt={product.name} />

                            <span>
                              <strong>{product.name}</strong>
                              <small>{product.brand}</small>
                              <small>
                                ₹{product.price.toLocaleString("en-IN")}
                              </small>
                            </span>

                            <ArrowRight size={16} />
                          </button>
                        ))}

                        <button
                          type="button"
                          className="lux-view-results"
                          onClick={handleSearch}
                        >
                          VIEW ALL RESULTS
                        </button>
                      </>
                    ) : (
                      <p className="lux-no-results">
                        No fragrances found. Try another search.
                      </p>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* WISHLIST */}
          <Link
            to="/wishlist"
            className="lux-icon-button lux-count-link"
            aria-label="Wishlist"
            onClick={closeAll}
          >
            <Heart size={20} />

            {wishlistCount > 0 && (
              <span className="lux-count">{wishlistCount}</span>
            )}
          </Link>

          {/* CART */}
          <Link
            to="/cart"
            className="lux-icon-button lux-count-link"
            aria-label="Shopping cart"
            onClick={closeAll}
          >
            <ShoppingBag size={20} />

            {cartCount > 0 && <span className="lux-count">{cartCount}</span>}
          </Link>

          {/* ACCOUNT */}
          <div className="lux-account-wrapper">
            <button
              type="button"
              className={`lux-account-button ${accountOpen ? "active" : ""}`}
              onClick={() => {
                setAccountOpen(!accountOpen);
                setSearchOpen(false);
                setMenuOpen(false);
              }}
            >
              <UserRound size={19} />
              <span>{user?.name?.split(" ")[0] || "Account"}</span>
              <ChevronDown size={14} />
            </button>

            {accountOpen && (
              <div className="lux-account-dropdown">
                <div className="lux-account-heading">
                  <div className="lux-account-avatar">
                    <UserRound size={23} />
                  </div>

                  <div>
                    <strong>{user?.name}</strong>
                    <span>{user?.email}</span>
                  </div>
                </div>

                <div className="lux-dropdown-divider" />

                <Link to="/profile" onClick={closeAll}>
                  <UserRound size={17} />
                  My Profile
                </Link>

                <Link to="/my-orders" onClick={closeAll}>
                  <Package size={17} />
                  My Orders
                </Link>

                <Link to="/wishlist" onClick={closeAll}>
                  <Heart size={17} />
                  My Wishlist
                </Link>

                <div className="lux-dropdown-divider" />

                <button
                  type="button"
                  className="lux-logout-button"
                  onClick={handleLogout}
                >
                  <LogOut size={17} />
                  Logout
                </button>
              </div>
            )}
          </div>

          {/* MOBILE MENU */}
          <button
            type="button"
            className="lux-menu-button"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => {
              setMenuOpen(!menuOpen);
              setSearchOpen(false);
              setAccountOpen(false);
            }}
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
