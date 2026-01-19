import { motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

const THEME_KEY = "jobflix-theme";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    const stored = localStorage.getItem(THEME_KEY);
    return stored === "light" || stored === "dark" ? stored : "dark";
  });

  useEffect(() => {
    localStorage.setItem(THEME_KEY, theme);

    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <motion.button
      onClick={toggleTheme}
      whileHover={{ scale: 1.07 }}
      whileTap={{ scale: 0.90 }}
      className="h-10 w-10 flex items-center justify-center rounded-full bg-white/10 text-white"
    >
      {theme === "dark" ? (
        <Moon className="h-5 w-5 text-red-400" />
      ) : (
        <Sun className="h-5 w-5 text-yellow-500" />
      )}
    </motion.button>
  );
}
