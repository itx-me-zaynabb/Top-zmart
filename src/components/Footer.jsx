/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";

const cols = [
  {
    title: "Shop",
    links: ["Grocery", "Bakery", "Pizza", "Flash Deals", "New Arrivals"],
  },
  {
    title: "Company",
    links: ["About Us", "Careers", "Press", "Contact", "Blog"],
  },
  {
    title: "Support",
    links: ["Help Center", "Track Order", "Returns", "Privacy Policy", "Terms"],
  },
];

export default function Footer() {
  return (
    <footer className="relative bg-[#030303] overflow-hidden border-t border-white/10">
      {/* Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-72 sm:w-96 md:w-[500px] h-32 sm:h-40 bg-green-500/10 blur-[100px] rounded-full pointer-events-none" />

      {/* Big bg text */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-[4rem] sm:text-[7rem] md:text-[10rem] lg:text-[14rem] font-black uppercase text-white/[0.03] select-none pointer-events-none leading-none whitespace-nowrap">
        TOPZEE
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-14 sm:pt-20 pb-8 sm:pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 sm:gap-12 mb-14 sm:mb-16">
          {/* Brand */}
          <div className="lg:col-span-2 text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-2 mb-5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center text-black font-black">
                Z
              </div>

              {/* FIXED TOP WHITE */}
              <span className="text-xl sm:text-2xl font-black tracking-[.2em] sm:tracking-[.3em] text-white">
                TOP <span className="text-green-400">ZEE</span>
              </span>
            </div>

            <p className="text-white/45 text-sm leading-relaxed max-w-xs mx-auto sm:mx-0 mb-7">
              Pakistan's most cinematic smart grocery experience — fresh
              products, futuristic UI, and lightning-fast delivery.
            </p>

            {/* Social */}
            <div className="flex justify-center sm:justify-start gap-3">
              {["𝕏", "in", "f", "📸"].map((s, i) => (
                <motion.button
                  key={i}
                  whileHover={{ scale: 1.15, y: -3 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-9 h-9 rounded-xl border border-white/15 bg-white/5 flex items-center justify-center text-white/50 hover:text-white hover:border-white/30 transition-all text-sm"
                >
                  {s}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Links */}
          {cols.map((col, i) => (
            <div key={i} className="text-center sm:text-left">
              <div className="text-xs uppercase tracking-[.3em] text-white/40 mb-5">
                {col.title}
              </div>

              <ul className="space-y-3">
                {col.links.map((link, j) => (
                  <li key={j}>
                    <motion.a
                      href="#"
                      whileHover={{ x: 4 }}
                      className="text-white/55 text-sm hover:text-green-400 transition-colors block"
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="pt-6 sm:pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <div className="text-white/30 text-[10px] sm:text-xs tracking-widest">
            © TOP ZEE SMART MART. ALL RIGHTS RESERVED.
          </div>

          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-white/30 text-[10px] sm:text-xs tracking-widest">
              ALL SYSTEMS OPERATIONAL
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
