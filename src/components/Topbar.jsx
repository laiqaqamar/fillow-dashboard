import { Menu, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Topbar({ title, onMenuClick }) {
  const { user, logout } = useAuth();

  const navigate = useNavigate();

  function handleLogout() {
    logout();

    navigate("/login");
  }

  return (
    <header className="sticky top-0 z-20 h-16 bg-white border-b border-gray-100 flex items-center justify-between px-4 lg:px-6">
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="lg:hidden text-gray-600"
        >
          <Menu size={22} />
        </button>

        <h1 className="text-lg font-semibold text-gray-800">
          {title}
        </h1>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden sm:block text-right">
          <p className="text-sm font-medium text-gray-800">
            {user?.name}
          </p>

          <p className="text-xs text-gray-400">
            {user?.email}
          </p>
        </div>

        <div className="w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center font-bold">
          {user?.name?.[0]?.toUpperCase() || "U"}
        </div>

        <button
          onClick={handleLogout}
          className="text-red-500 hover:text-red-700"
        >
          <LogOut size={18} />
        </button>
      </div>
    </header>
  );
}