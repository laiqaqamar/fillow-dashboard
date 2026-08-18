import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

// Demo users
const users = [
  {
    email: "demo@fillow.com",
    password: "123456",
    name: "Demo User",
  },
  {
    email: "admin@fillow.com",
    password: "123456",
    name: "Admin User",
  },
  {
    email: "john@fillow.com",
    password: "123456",
    name: "John",
  },
];

export function AuthProvider({ children }) {
  // Keep the user logged in after refreshing the page
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("fillow_user");

    return savedUser ? JSON.parse(savedUser) : null;
  });

  // Login function
  function login(email, password) {
    const foundUser = users.find(
      (user) =>
        user.email === email &&
        user.password === password
    );

    // Wrong email or password
    if (!foundUser) {
      return false;
    }

    // Data we want to save for the logged-in user
    const userData = {
      email: foundUser.email,
      name: foundUser.name,
    };

    // Save user in browser
    localStorage.setItem(
      "fillow_user",
      JSON.stringify(userData)
    );

    // Update React state
    setUser(userData);

    return true;
  }

  // Logout function
  function logout() {
    localStorage.removeItem("fillow_user");
    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook
export function useAuth() {
  return useContext(AuthContext);
}