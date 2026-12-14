import { useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Boxes,
  Users,
  Star,
  LogOut,
  Sparkles,
} from "lucide-react";

function AdminNavbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard, path: "/admin/dashboard" },
    { name: "Products", icon: Package, path: "/admin/products" },
    { name: "Orders", icon: ShoppingBag, path: "/admin/orders" },
    { name: "Stock", icon: Boxes, path: "/admin/stock" },
    { name: "Users", icon: Users, path: "/admin/users" },
    { name: "Reviews", icon: Star, path: "/admin/reviews" },
  ];

  const handleLogout = () => {
    localStorage.removeItem("scentstudioAdmin");
    navigate("/login");
  };

  return (
    <nav style={styles.navbar}>
      <div style={styles.logo} onClick={() => navigate("/admin/dashboard")}>
        <div style={styles.logoIcon}>
          <Sparkles size={25} strokeWidth={1.4} />
        </div>

        <div>
          <div style={styles.logoText}>
            SCENT<span>STUDIO</span>
          </div>
          <span style={styles.logoSub}>ADMIN PANEL</span>
        </div>
      </div>

      <div style={styles.menu}>
        {menuItems.map((item) => {
          const Icon = item.icon;
          const active = location.pathname === item.path;

          return (
            <button
              key={item.name}
              style={{
                ...styles.menuItem,
                ...(active ? styles.activeMenu : {}),
              }}
              onClick={() => navigate(item.path)}
            >
              <Icon size={17} />
              {item.name}
            </button>
          );
        })}
      </div>

      <button style={styles.logoutButton} onClick={handleLogout}>
        <LogOut size={17} />
        Logout
      </button>
    </nav>
  );
}

const styles = {
  navbar: {
    position: "sticky",
    top: 0,
    zIndex: 1000,
    minHeight: "82px",
    background: "#49392d",
    color: "#fff",
    padding: "12px 35px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "20px",
    flexWrap: "wrap",
    boxSizing: "border-box",
  },

  logo: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    cursor: "pointer",
    whiteSpace: "nowrap",
  },

  logoIcon: {
    width: "43px",
    height: "43px",
    borderRadius: "50%",
    background: "#80664f",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  logoText: {
    fontFamily: "Georgia, serif",
    fontSize: "19px",
    letterSpacing: "1.5px",
    fontWeight: "600",
  },

  logoSub: {
    display: "block",
    fontSize: "9px",
    letterSpacing: "3px",
    color: "#c9b49d",
    marginTop: "4px",
  },

  menu: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "5px",
    flexWrap: "wrap",
  },

  menuItem: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "7px",
    padding: "12px 13px",
    border: "none",
    borderRadius: "4px",
    background: "transparent",
    color: "#eee4d8",
    fontSize: "13px",
    cursor: "pointer",
    whiteSpace: "nowrap",
  },

  activeMenu: {
    background: "#715941",
    color: "#fff",
  },

  logoutButton: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    padding: "11px 15px",
    border: "1px solid #806e5b",
    borderRadius: "4px",
    background: "transparent",
    color: "#fff",
    cursor: "pointer",
    fontSize: "13px",
    whiteSpace: "nowrap",
  },
};

export default AdminNavbar;
