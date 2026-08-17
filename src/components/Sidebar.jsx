import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";

import {
  LayoutDashboard,
  FolderKanban,
  Users,
  CalendarDays,
  X,
} from "lucide-react";

const navItems = [
  {
    to: "/dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
  },
  {
    to: "/projects",
    label: "Projects",
    icon: FolderKanban,
  },
  {
    to: "/contacts",
    label: "Contacts",
    icon: Users,
  },
  {
    to: "/calendar",
    label: "Calendar",
    icon: CalendarDays,
  },
];

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {open && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/40 z-30 lg:hidden"
        />
      )}

      <aside
        className={`
          fixed top-0 left-0
          h-screen w-64
          bg-white
          border-r border-gray-100
          z-40
          p-5
          transition-transform duration-300
          ${open ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0
        `}
      >
        {/* Logo */}

        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 bg-primary rounded-lg flex items-center justify-center text-white font-bold">
              F
            </div>

            <span className="text-xl font-bold text-gray-800">
              Fillow
            </span>
          </div>

          <button
            onClick={onClose}
            className="lg:hidden text-gray-500"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}

        <nav className="space-y-2">
          <p className="text-xs uppercase text-gray-400 font-semibold px-3 mb-3">
            Main
          </p>

          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={onClose}
                className={({ isActive }) =>
                  `
                  relative flex items-center gap-3
                  px-3 py-3
                  rounded-lg
                  text-sm font-medium
                  transition-colors
                  ${
                    isActive
                      ? "text-primary bg-primary/10"
                      : "text-gray-600 hover:bg-gray-50"
                  }
                  `
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.div
                        layoutId="active-sidebar"
                        className="absolute inset-0 bg-primary/10 rounded-lg"
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 30,
                        }}
                      />
                    )}

                    <Icon
                      size={18}
                      className="relative z-10"
                    />

                    <span className="relative z-10">
                      {item.label}
                    </span>
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Bottom card */}

        <div className="absolute bottom-5 left-5 right-5">
          <div className="bg-primary/5 rounded-xl p-4 text-center">
            <p className="text-xs text-gray-500 mb-3">
              Manage your projects easily
            </p>

            <button className="w-full bg-primary text-white text-xs font-semibold py-2 rounded-lg">
              Try Free Now
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}