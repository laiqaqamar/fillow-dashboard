import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
} from "lucide-react";
import {
  useNavigate,
  useLocation,
} from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [email, setEmail] = useState("demo@fillow.com");
  const [password, setPassword] = useState("123456");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const { login } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();

  // If user was trying to access a protected page,
  // send them back there after login.
  const from =
    location.state?.from?.pathname || "/dashboard";

  function handleSubmit(e) {
    e.preventDefault();

    // Check empty fields
    if (!email || !password) {
      setError("Please fill in both fields.");
      return;
    }

    // Check password length
    if (password.length < 6) {
      setError(
        "Password must be at least 6 characters."
      );
      return;
    }

    // Try to login
    const success = login(email, password);

    if (success) {
      // Login successful
      setError("");

      navigate(from, {
        replace: true,
      });
    } else {
      // Login failed
      setError("Invalid email or password.");
    }
  }

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-bg px-4">
      <motion.div
        initial={{
          opacity: 0,
          y: 20,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.4,
        }}
        className="w-full max-w-md bg-white rounded-2xl shadow-sm border border-gray-100 p-8"
      >
        {/* Logo */}
        <div className="flex items-center gap-2 mb-8">
          <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center text-white font-bold">
            F
          </div>

          <span className="font-semibold text-xl text-gray-800">
            Fillow
          </span>
        </div>

        {/* Heading */}
        <h2 className="text-2xl font-bold text-gray-800">
          Welcome Back 👋
        </h2>

        <p className="text-sm text-gray-400 mt-1 mb-6">
          Sign in to continue to your dashboard
        </p>

        {/* Login Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >
          {/* Email */}
          <div>
            <label className="text-sm font-medium text-gray-600 mb-1 block">
              Email
            </label>

            <div className="flex items-center border border-gray-200 rounded-lg px-3 py-2.5 focus-within:border-primary transition-colors">
              <Mail
                size={16}
                className="text-gray-400"
              />

              <input
                type="email"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                placeholder="you@example.com"
                className="w-full outline-none text-sm px-2"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="text-sm font-medium text-gray-600 mb-1 block">
              Password
            </label>

            <div className="flex items-center border border-gray-200 rounded-lg px-3 py-2.5 focus-within:border-primary transition-colors">
              <Lock
                size={16}
                className="text-gray-400"
              />

              <input
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
                placeholder="••••••••"
                className="w-full outline-none text-sm px-2"
              />

              <button
                type="button"
                onClick={() =>
                  setShowPassword(
                    (previous) => !previous
                  )
                }
                className="text-gray-400"
              >
                {showPassword ? (
                  <EyeOff size={16} />
                ) : (
                  <Eye size={16} />
                )}
              </button>
            </div>
          </div>

          {/* Error */}
          {error && (
            <motion.p
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              className="text-sm text-red-500 bg-red-50 px-3 py-2 rounded-lg"
            >
              {error}
            </motion.p>
          )}

          {/* Remember + Forgot */}
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-gray-500">
              <input
                type="checkbox"
                className="accent-primary"
              />

              Remember me
            </label>

            <button
              type="button"
              className="text-primary font-medium"
            >
              Forgot password?
            </button>
          </div>

          {/* Sign In Button */}
          <motion.button
            whileTap={{
              scale: 0.98,
            }}
            type="submit"
            className="w-full bg-primary text-white font-semibold py-2.5 rounded-lg hover:bg-primary-dark transition-colors"
          >
            Sign In
          </motion.button>
        </form>

        {/* Demo information */}
        <div className="mt-6 text-center">
          <p className="text-xs text-gray-400">
            Demo credentials are already filled.
          </p>

          <p className="text-xs text-gray-400 mt-2">
            demo@fillow.com / 123456
          </p>
        </div>
      </motion.div>
    </div>
  );
}