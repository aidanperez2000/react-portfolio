import * as RadixButton from "@radix-ui/react-slot";
import { Moon, Sun } from "lucide-react";

interface NavbarProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
}

export default function Navbar({ darkMode, toggleDarkMode }: NavbarProps) {
  return (
    <nav className="p-4 flex flex-wrap justify-between items-center gap-3 shadow-md w-full bg-white dark:bg-gray-900 z-50">
      <span className="text-2xl font-bold">Aidan Perez</span>
      <ul className="order-last flex w-full flex-wrap justify-center gap-x-5 gap-y-2 lg:order-none lg:w-auto">
        {["About", "Skills", "Experience", "Education", "Hobbies", "Projects", "Contact"].map((section) => (
          <li key={section}>
            <a href={`#${section.toLowerCase()}`} className="hover:text-blue-500">
              {section}
            </a>
          </li>
        ))}
      </ul>
      <RadixButton.Slot>
        <button type="button" aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"} onClick={toggleDarkMode} className="p-2 bg-gray-200 dark:bg-gray-800 rounded-full">
          {darkMode ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} className="text-black" />}
        </button>
      </RadixButton.Slot>
    </nav>
  );
}
