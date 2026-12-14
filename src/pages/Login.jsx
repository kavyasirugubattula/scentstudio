import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Sparkles, ArrowRight } from "lucide-react";
import "../styles/auth.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const { login, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const registered = location.state?.registered;

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    const enteredEmail = email.trim().toLowerCase();

    // ADMIN LOGIN
    if (enteredEmail === "admin@scentstudio.com" && password === "admin123") {
      logout();

      localStorage.setItem(
        "scentstudioAdmin",
        JSON.stringify({ email: enteredEmail }),
      );

      setEmail("");
      setPassword("");

      navigate("/admin/dashboard", { replace: true });
      return;
    }
    // CUSTOMER LOGIN
    const result = login(email.trim(), password);

    if (result.success) {
      setEmail("");
      setPassword("");

      navigate("/", { replace: true });
    } else {
      setError("Invalid email or password.");
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-visual login-visual">
        <Link to="/login" className="auth-brand">
          <Sparkles size={24} strokeWidth={1.4} />
          <span>SCENTSTUDIO</span>
        </Link>

        <div className="auth-visual-content">
          <p className="auth-visual-kicker">THE ART OF FINE FRAGRANCE</p>

          <h1>
            A scent that
            <br />
            feels like <em>you.</em>
          </h1>

          <p>
            Discover the beauty of fragrance. Find the scent that tells your
            story and makes every moment memorable.
          </p>

          <div className="auth-visual-line"></div>

          <span className="auth-visual-caption">FIND YOUR SIGNATURE SCENT</span>
        </div>

        <div className="auth-visual-bottom">
          <span>SCENTSTUDIO</span>
          <span>FRAGRANCE • EMOTION • ELEGANCE</span>
        </div>
      </section>

      <section className="auth-form-section">
        <div className="auth-form-container">
          <div className="auth-mobile-logo">
            <Sparkles size={23} />
            <span>SCENTSTUDIO</span>
          </div>

          <p className="auth-eyebrow">WELCOME BACK</p>

          <h2>Sign In</h2>

          <p className="auth-subtitle">
            Your favourite fragrances are waiting for you. Sign in to continue
            your journey.
          </p>

          {registered && (
            <p className="auth-success" role="status">
              Account created successfully! Please log in.
            </p>
          )}

          {error && (
            <p className="auth-error" role="alert">
              {error}
            </p>
          )}

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="auth-input-group">
              <label htmlFor="login-email">Email Address</label>

              <input
                id="login-email"
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
              />
            </div>

            <div className="auth-input-group">
              <label htmlFor="login-password">Password</label>

              <input
                id="login-password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
              />
            </div>

            <button type="submit" className="auth-button">
              <span>SIGN IN</span>
              <ArrowRight size={17} />
            </button>
          </form>

          <p className="auth-switch">
            New to ScentStudio?
            <Link to="/register">Create Account</Link>
          </p>

          <div className="auth-divider">
            <span></span>
            <Sparkles size={15} />
            <span></span>
          </div>

          <p className="auth-footer">Discover your signature scent.</p>
        </div>
      </section>
    </main>
  );
}

export default Login;
