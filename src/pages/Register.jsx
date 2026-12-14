import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Sparkles, ArrowRight } from "lucide-react";
import "../styles/auth.css";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    const result = register(name.trim(), email.trim(), password);

    if (result.success) {
      setName("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");

      navigate("/login", {
        state: { registered: true },
        replace: true,
      });
    } else {
      setError(result.message);
    }
  };

  return (
    <main className="auth-page">
      {/* LEFT IMAGE SECTION */}
      <section className="auth-visual register-visual">
        <Link to="/register" className="auth-brand">
          <Sparkles size={24} strokeWidth={1.4} />
          <span>SCENTSTUDIO</span>
        </Link>

        <div className="auth-visual-content">
          <p className="auth-visual-kicker">YOUR STORY. YOUR FRAGRANCE.</p>

          <h1>
            Discover a
            <br />
            world of <em>scents.</em>
          </h1>

          <p>
            Every fragrance has a story. Begin yours with scents that celebrate
            your individuality and style.
          </p>

          <div className="auth-visual-line"></div>

          <span className="auth-visual-caption">A FRAGRANCE FOR EVERY YOU</span>
        </div>

        <div className="auth-visual-bottom">
          <span>SCENTSTUDIO</span>
          <span>FRAGRANCE • EMOTION • ELEGANCE</span>
        </div>
      </section>

      {/* RIGHT REGISTER SECTION */}
      <section className="auth-form-section">
        <div className="auth-form-container register-container">
          <div className="auth-mobile-logo">
            <Sparkles size={23} />
            <span>SCENTSTUDIO</span>
          </div>

          <p className="auth-eyebrow">JOIN OUR WORLD</p>

          <h2>Create Account</h2>

          <p className="auth-subtitle">
            Create your account and begin your journey into the world of
            exceptional fragrances.
          </p>

          {error && (
            <p className="auth-error" role="alert">
              {error}
            </p>
          )}

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="auth-input-group">
              <label htmlFor="register-name">Full Name</label>

              <input
                id="register-name"
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="name"
                required
              />
            </div>

            <div className="auth-input-group">
              <label htmlFor="register-email">Email Address</label>

              <input
                id="register-email"
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
              />
            </div>

            <div className="auth-input-group">
              <label htmlFor="register-password">Password</label>

              <input
                id="register-password"
                type="password"
                placeholder="Create a password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="new-password"
                minLength={6}
                required
              />
            </div>

            <div className="auth-input-group">
              <label htmlFor="register-confirm-password">
                Confirm Password
              </label>

              <input
                id="register-confirm-password"
                type="password"
                placeholder="Re-enter your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                autoComplete="new-password"
                minLength={6}
                required
              />
            </div>

            <button type="submit" className="auth-button">
              <span>CREATE ACCOUNT</span>
              <ArrowRight size={17} />
            </button>
          </form>

          <p className="auth-switch">
            Already have an account?
            <Link to="/login">Sign In</Link>
          </p>

          <div className="auth-divider">
            <span></span>
            <Sparkles size={15} />
            <span></span>
          </div>

          <p className="auth-footer">A fragrance for every moment.</p>
        </div>
      </section>
    </main>
  );
}

export default Register;
