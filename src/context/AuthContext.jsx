import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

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
    email: "Laiqa@fillow.com",
    password: "123456",
    name: "laiqa",
  },
];

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("fillow_user");

    return savedUser
      ? JSON.parse(savedUser)
      : null;
  });

  function login(email, password) {
    const foundUser = users.find(
      (user) =>
        user.email === email &&
        user.password === password
    );

    if (!foundUser) {
      return false;
    }

    const userData = {
      email: foundUser.email,
      name: foundUser.name,
    };

    localStorage.setItem(
      "fillow_user",
      JSON.stringify(userData)
    );

    setUser(userData);

    return true;
  }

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

export function useAuth() {
  return useContext(AuthContext);
}