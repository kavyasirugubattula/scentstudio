import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

function getSavedUser() {
  try {
    return JSON.parse(localStorage.getItem("scentstudioUser")) || null;
  } catch {
    return null;
  }
}

function getSavedCustomers() {
  try {
    const users = JSON.parse(localStorage.getItem("scentstudioUsers") || "[]");

    return Array.isArray(users) ? users : [];
  } catch {
    return [];
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(getSavedUser);

  const register = (name, email, password) => {
    const users = getSavedCustomers();

    const existingUser = users.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase(),
    );

    if (existingUser) {
      return {
        success: false,
        message: "This email is already registered.",
      };
    }

    const newUser = {
      name,
      email: email.trim(),
      password,
    };

    users.push(newUser);

    localStorage.setItem("scentstudioUsers", JSON.stringify(users));

    return { success: true };
  };

  const login = (email, password) => {
    const users = getSavedCustomers();

    const existingUser = users.find(
      (u) =>
        u.email.toLowerCase() === email.trim().toLowerCase() &&
        u.password === password,
    );

    if (!existingUser) {
      return {
        success: false,
        message: "Invalid email or password.",
      };
    }

    const loggedInUser = {
      name: existingUser.name,
      email: existingUser.email,
    };

    // Clear any previous admin session.
    localStorage.removeItem("scentstudioAdmin");

    setUser(loggedInUser);

    localStorage.setItem("scentstudioUser", JSON.stringify(loggedInUser));

    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("scentstudioUser");
  };

  return (
    <AuthContext.Provider value={{ user, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
