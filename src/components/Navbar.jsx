import React, { useContext } from "react";
import { H1 } from "../ui/Headers";
import { IoIosSearch } from "react-icons/io";
import { Moon, Sun } from "lucide-react";
import { ThemeContext } from "../context/ThemeContext";

const Navbar = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <nav
      className={`w-full border-b transition-all duration-300
        ${theme === "light"
          ? "bg-blue-500 border-blue-400 shadow-sm"
          : "bg-gray-900 border-gray-700 shadow-md shadow-black/40"}
      `}
    >
      {/* Top row */}
      <div className="flex items-center justify-between px-3 py-2 sm:px-6 sm:py-3">
        <H1 className="text-white text-lg sm:text-lg">To-Do</H1>

        <button
          onClick={toggleTheme}
          className="text-white p-2 rounded-full hover:bg-white/20"
        >
          {theme === "light" ? <Moon size={24} /> : <Sun size={24} />}
        </button>
      </div>

      {/* Search row */}
      <div className="px-3 pb-2 sm:px-6 sm:pb-3 flex justify-center">
        <div
          className={`flex items-center rounded-lg px-3 py-1 w-full max-w-xs sm:max-w-md
            ${theme === "light" ? "bg-white" : "bg-gray-800"}
          `}
        >
          <IoIosSearch
            size={18}
            className={theme === "light" ? "text-gray-500" : "text-gray-300"}
          />

          <input
            type="text"
            placeholder="Search"
            className={`bg-transparent outline-none w-full ml-2 text-sm
              ${theme === "light" ? "text-gray-700" : "text-white"}
            `}
          />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
