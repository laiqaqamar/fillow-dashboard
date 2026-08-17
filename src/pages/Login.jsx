import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [email, setEmail] = useState("demo@fillow.com");
  const [password, setPassword] = useState("123456");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const { login } = useAuth();

  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();

    if (!email || !password) {
      setError("Please enter email and password.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setError("");

    login(email);

    navigate("/dashboard");
  }

  return (
    <div className="min-h-screen bg-bg flex items-center justify-center px-4">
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
        className="w-full max-w-md bg-white rounded-2xl border border-gray-100 shadow-sm p-8"
      >
       

        <div className="flex items-center gap-2 mb-8">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white font-bold">
            F
          </div>

          <span className="text-xl font-bold text-gray-800">
            Fillow
          </span>
        </div>

        <h2 className="text-2xl font-bold text-gray-800">
          Welcome Back 👋
        </h2>

        <p className="text-sm text-gray-400 mt-1 mb-6">
          Sign in to continue to your dashboard
        </p>

        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >


          <div>
            <label className="text-sm font-medium text-gray-600">
              Email
            </label>

            <div className="flex items-center border rounded-lg px-3 py-2.5 mt-1">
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
                className="w-full outline-none text-sm px-2"
                placeholder="you@example.com"
              />
            </div>
          </div>

        

          <div>
            <label className="text-sm font-medium text-gray-600">
              Password
            </label>

            <div className="flex items-center border rounded-lg px-3 py-2.5 mt-1">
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
                className="w-full outline-none text-sm px-2"
                placeholder="******"
              />

              <button
                type="button"
                onClick={() =>
                  setShowPassword(
                    !showPassword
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

      
          {error && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-sm text-red-500 bg-red-50 p-3 rounded-lg"
            >
              {error}
            </motion.p>
          )}

   

          <motion.button
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full bg-primary text-white font-semibold py-2.5 rounded-lg hover:bg-primary-dark"
          >
            Sign In
          </motion.button>
        </form>

        <p className="text-xs text-gray-400 text-center mt-6">
          Demo credentials are already filled.
        </p>
      </motion.div>
    </div>
  );
}