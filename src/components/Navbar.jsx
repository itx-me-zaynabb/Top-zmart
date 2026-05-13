import { NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const links = [
  { name: "Home", path: "/" },
  { name: "Grocery", path: "/grocery" },
  { name: "Bakery", path: "/bakery" },
  { name: "Pizza", path: "/pizza" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="fixed top-0 left-0 w-full z-50 bg-black/30 backdrop-blur-xl border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* LOGO */}
        <motion.h1
          whileHover={{ scale: 1.05 }}
          className="text-xl md:text-2xl font-black tracking-[0.4em] text-white"
        >
          TOP <span className="text-green-400">ZMART</span>
        </motion.h1>

        {/* DESKTOP LINKS */}
        <ul className="hidden md:flex items-center gap-10 text-sm uppercase tracking-widest">
          {links.map((link, i) => (
            <li key={i}>
              <NavLink
                to={link.path}
                className={({ isActive }) =>
                  `relative px-2 py-1 transition ${
                    isActive
                      ? "text-green-400"
                      : "text-white/70 hover:text-white"
                  }`
                }
              >
                {link.name}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* MOBILE BUTTON */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => setOpen(!open)}
          className="md:hidden text-white text-sm border border-white/20 px-4 py-2 rounded-full"
        >
          {open ? "CLOSE" : "MENU"}
        </motion.button>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="md:hidden overflow-hidden bg-black/60 backdrop-blur-xl border-t border-white/10"
          >
            <div className="flex flex-col items-center gap-6 py-8 text-sm uppercase tracking-widest">
              {links.map((link, i) => (
                <NavLink
                  key={i}
                  to={link.path}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `transition ${
                      isActive
                        ? "text-green-400"
                        : "text-white/70 hover:text-white"
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* TOP GLOW LINE */}
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/20 to-transparent" />
    </motion.nav>
  );
};

export default Navbar;
