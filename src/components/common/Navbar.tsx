import { motion } from "framer-motion";
import { NavLink, useNavigate } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const navigate = useNavigate();

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      className="fixed top-0 inset-x-0 z-50"
    >
      <div className="mx-auto max-w-7xl px-4">
        <div className="mt-3 rounded-2xl bg-black/60 backdrop-blur-xl border border-white/10 shadow-lg">
          <div className="flex items-center justify-between px-5 py-3">
            {/* Brand */}
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate("/candidate/jobs")}
              className="flex items-center gap-2 focus:outline-none"
            >
              <span className="text-xl font-extrabold tracking-tight text-white">
                Job<span className="text-[#e50914]">Flix</span>
              </span>
            </motion.button>

            {/* Nav */}
            <nav className="hidden md:flex items-center gap-6">
              <NavItem to="/candidate/jobs" label="Jobs" />
              <NavItem to="/candidate/search" label="Search" />
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate("/candidate/search")}
                className="rounded-lg bg-[#e50914] px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 transition"
              >
                Find Jobs
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </motion.header>
  );
}

function NavItem({ to, label }: { to: string; label: string }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        [
          "relative text-sm font-medium transition",
          isActive ? "text-white" : "text-gray-300 hover:text-white",
        ].join(" ")
      }
    >
      {({ isActive }) => (
        <>
          <span>{label}</span>
          {isActive && (
            <motion.span
              layoutId="nav-underline"
              className="absolute -bottom-2 left-0 right-0 h-[2px] rounded bg-[#e50914]"
            />
          )}
        </>
      )}
    </NavLink>
  );
}
