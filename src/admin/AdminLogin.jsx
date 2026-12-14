import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LockKeyhole, Mail, ArrowLeft } from "lucide-react";

function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    if (email === "admin@scentstudio.com" && password === "admin123") {
      localStorage.setItem(
        "scentstudioAdmin",
        JSON.stringify({ email: email }),
      );

      navigate("/admin/dashboard");
    } else {
      setError("Invalid admin email or password.");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.loginCard}>
        <a href="/" style={styles.backLink}>
          <ArrowLeft size={16} />
          Back to Store
        </a>

        <div style={styles.logo}>SCENTSTUDIO</div>
        <p style={styles.subtitle}>ADMINISTRATION</p>

        <div style={styles.iconBox}>
          <LockKeyhole size={25} />
        </div>

        <h2 style={styles.heading}>Admin Login</h2>
        <p style={styles.description}>Sign in to manage your store.</p>

        <form onSubmit={handleLogin}>
          <label style={styles.label}>Email Address</label>

          <div style={styles.inputBox}>
            <Mail size={18} />
            <input
              type="email"
              placeholder="Enter admin email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={styles.input}
            />
          </div>

          <label style={styles.label}>Password</label>

          <div style={styles.inputBox}>
            <LockKeyhole size={18} />
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={styles.input}
            />
          </div>

          {error && <p style={styles.error}>{error}</p>}

          <button type="submit" style={styles.button}>
            Sign In
          </button>
        </form>

        <p style={styles.footer}>ScentStudio Store Management</p>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#f5f0e8",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
    fontFamily: "Arial, sans-serif",
  },
  loginCard: {
    width: "100%",
    maxWidth: "420px",
    background: "#fffdf9",
    padding: "38px",
    border: "1px solid #e8dfd2",
    borderRadius: "8px",
    boxShadow: "0 12px 35px rgba(70, 48, 30, 0.08)",
  },
  backLink: {
    display: "flex",
    alignItems: "center",
    gap: "7px",
    color: "#79634e",
    textDecoration: "none",
    fontSize: "13px",
    marginBottom: "30px",
  },
  logo: {
    textAlign: "center",
    color: "#513d2e",
    fontSize: "23px",
    letterSpacing: "4px",
    fontWeight: "600",
  },
  subtitle: {
    textAlign: "center",
    color: "#a18b75",
    fontSize: "10px",
    letterSpacing: "3px",
    marginTop: "8px",
  },
  iconBox: {
    width: "50px",
    height: "50px",
    background: "#eee5d9",
    color: "#684e39",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "30px auto 18px",
  },
  heading: {
    textAlign: "center",
    color: "#493729",
    fontSize: "25px",
    fontWeight: "500",
    margin: "0 0 8px",
  },
  description: {
    textAlign: "center",
    color: "#928477",
    fontSize: "13px",
    marginBottom: "28px",
  },
  label: {
    display: "block",
    color: "#594635",
    fontSize: "13px",
    marginBottom: "9px",
    marginTop: "18px",
  },
  inputBox: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    border: "1px solid #ded3c5",
    padding: "0 13px",
    height: "47px",
    color: "#947e68",
  },
  input: {
    width: "100%",
    border: "none",
    outline: "none",
    background: "transparent",
    fontSize: "13px",
    color: "#493729",
  },
  error: {
    color: "#b0443c",
    fontSize: "13px",
    marginTop: "14px",
  },
  button: {
    width: "100%",
    height: "48px",
    border: "none",
    background: "#604832",
    color: "#fff",
    fontSize: "13px",
    letterSpacing: "1px",
    cursor: "pointer",
    marginTop: "25px",
  },
  footer: {
    textAlign: "center",
    color: "#a49585",
    fontSize: "11px",
    marginTop: "25px",
  },
};

export default AdminLogin;
