import { NavLink } from "react-router-dom";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from "framer-motion";
import { useState, useEffect } from "react";

const links = [
  { name: "Home", path: "/" },
  { name: "Grocery", path: "/grocery" },
  { name: "Bakery", path: "/bakery" },
  { name: "Pizza", path: "/pizza" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  const bgOpacity = useTransform(scrollY, [0, 80], [0.2, 0.85]);

  useEffect(() => {
    const unsub = scrollY.on("change", (v) => setScrolled(v > 40));
    return unsub;
  }, [scrollY]);

  return (
    <>
      <motion.nav
        initial={{ y: -90, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 w-full z-50"
        style={{ backdropFilter: "blur(20px)" }}
      >
        {/* Animated bg */}
        <motion.div
          className="absolute inset-0 bg-black border-b border-white/10"
          style={{ opacity: bgOpacity }}
        />

        {/* Top glow line */}
        <motion.div
          className="absolute top-0 left-0 right-0 h-px"
          style={{
            background:
              "linear-gradient(90deg,transparent,rgba(74,222,128,0.5),rgba(255,255,255,0.3),rgba(74,222,128,0.5),transparent)",
          }}
          animate={{ backgroundPosition: ["200% 0", "-200% 0"] }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        />

        <div className="relative max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.04 }}
            className="flex items-center gap-2 cursor-pointer"
          >
            <motion.div
              className="w-8 h-8 rounded-lg bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center text-black font-black text-sm"
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              Z
            </motion.div>
            <span className="text-xl font-black tracking-[.35em] text-white">
              TOP <span className="text-green-400">ZEE</span>
            </span>
          </motion.div>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-1 list-none">
            {links.map((link, i) => (
              <li key={i}>
                <NavLink
                  to={link.path}
                  className={({ isActive }) =>
                    `relative px-5 py-2 text-xs uppercase tracking-[.2em] font-medium transition-colors rounded-full block
                    ${isActive ? "text-green-400" : "text-white/60 hover:text-white"}`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <motion.div
                          layoutId="nav-pill"
                          className="absolute inset-0 rounded-full bg-green-500/10 border border-green-500/20"
                          transition={{
                            type: "spring",
                            stiffness: 300,
                            damping: 30,
                          }}
                        />
                      )}
                      <span className="relative z-10">{link.name}</span>
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <motion.div className="relative">
              <motion.span
                className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-green-400 text-black text-[9px] font-black flex items-center justify-center"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                3
              </motion.span>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-white/70 hover:text-white hover:border-white/40 transition-all"
              >
                🛒
              </motion.button>
            </motion.div>

            <motion.button
              whileHover={{
                scale: 1.05,
                boxShadow: "0 0 25px rgba(74,222,128,0.4)",
              }}
              whileTap={{ scale: 0.95 }}
              className="px-5 py-2.5 rounded-full bg-green-400 text-black font-bold text-xs tracking-widest uppercase"
            >
              Order Now
            </motion.button>
          </div>

          {/* Mobile */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setOpen(!open)}
            className="md:hidden text-white text-xs border border-white/20 px-4 py-2 rounded-full"
          >
            {open ? "✕ CLOSE" : "☰ MENU"}
          </motion.button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="md:hidden overflow-hidden bg-black/80 backdrop-blur-2xl border-t border-white/10"
            >
              <div className="flex flex-col items-center gap-6 py-8 text-xs uppercase tracking-[.2em]">
                {links.map((link, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 }}
                  >
                    <NavLink
                      to={link.path}
                      onClick={() => setOpen(false)}
                      className={({ isActive }) =>
                        `transition ${isActive ? "text-green-400" : "text-white/60 hover:text-white"}`
                      }
                    >
                      {link.name}
                    </NavLink>
                  </motion.div>
                ))}
                <motion.button
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35 }}
                  className="px-8 py-3 rounded-full bg-green-400 text-black font-bold text-xs tracking-widest uppercase"
                >
                  Order Now
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
}
