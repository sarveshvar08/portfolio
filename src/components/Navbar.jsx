import { motion } from "framer-motion";
import { Menu } from "lucide-react";

const navItems = [
  "Home",
  "About",
  "Projects",
  "Skills",
  "Contact",
];

export default function Navbar() {
  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7 }}
      className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-7xl"
    >
      <div className="flex items-center justify-between rounded-full border border-white/10 bg-white/5 backdrop-blur-xl px-4 py-3 shadow-2xl">

        {/* Logo */}

        <h1 className="text-2xl font-bold tracking-wide">
          <span className="text-violet-500">S</span>arvesh
        </h1>

        {/* Desktop Menu */}

        <nav className="hidden md:flex items-center gap-2">

          {navItems.map((item, index) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className={`px-6 py-3 rounded-full transition-all duration-300 ${
                index === 0
                  ? "bg-gradient-to-r from-violet-600 to-purple-500"
                  : "hover:bg-white/10"
              }`}
            >
              {item}
            </a>
          ))}

        </nav>

        {/* CTA */}

        <button className="hidden md:block rounded-full bg-white px-6 py-3 font-semibold text-black transition hover:scale-105">
          Let's Talk
        </button>

        {/* Mobile */}

        <button className="md:hidden rounded-full border border-white/20 p-3">
          <Menu size={22} />
        </button>

      </div>
    </motion.header>
  );
}