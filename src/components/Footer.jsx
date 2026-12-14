import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <h2>SCENT STUDIO</h2>
          <p>Your scent. Your signature.</p>
          <span>Discover fragrances that tell your story.</span>
        </div>

        <div className="footer-links">
          <h3>Explore</h3>
          <Link to="/">Home</Link>
          <Link to="/shop">Shop</Link>
          <Link to="/fragrance-finder">Find Your Scent</Link>
        </div>

        <div className="footer-links">
          <h3>Customer Care</h3>
          <Link to="/login">My Account</Link>
          <Link to="/my-orders">My Orders</Link>
          <Link to="/cart">Shopping Cart</Link>
          <Link to="/wishlist">Wishlist</Link>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 ScentStudio. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
