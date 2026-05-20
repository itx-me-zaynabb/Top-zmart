import { motion } from "framer-motion";
import { useState, useEffect } from "react";

function Countdown() {
  const [time, setTime] = useState({ h: 5, m: 42, s: 17 });
  useEffect(() => {
    const id = setInterval(() => {
      setTime((t) => {
        let { h, m, s } = t;
        s--;
        if (s < 0) {
          s = 59;
          m--;
        }
        if (m < 0) {
          m = 59;
          h--;
        }
        if (h < 0) {
          h = 5;
          m = 59;
          s = 59;
        }
        return { h, m, s };
      });
    }, 1000);
    return () => clearInterval(id);
  }, []);
  const pad = (n) => String(n).padStart(2, "0");
  return (
    <div className="flex items-center gap-1 font-mono font-black text-green-400">
      {[pad(time.h), pad(time.m), pad(time.s)].map((v, i) => (
        <span key={i} className="flex items-center gap-1">
          <motion.span
            key={v}
            initial={{ y: -10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="bg-green-400/15 border border-green-400/20 rounded px-1.5 py-0.5 text-sm"
          >
            {v}
          </motion.span>
          {i < 2 && <span className="text-white/40 text-xs">:</span>}
        </span>
      ))}
    </div>
  );
}

const deals = [
  { emoji: "🥦", name: "Broccoli", discount: "40%", price: "Rs 89" },
  { emoji: "🍕", name: "Pepperoni Pizza", discount: "25%", price: "Rs 599" },
  { emoji: "🥖", name: "Sourdough", discount: "30%", price: "Rs 149" },
  { emoji: "🧀", name: "Cheddar Block", discount: "20%", price: "Rs 299" },
  { emoji: "🍎", name: "Red Apples", discount: "35%", price: "Rs 199" },
];

export default function DealsStrip() {
  return (
    <section className="relative py-16 bg-[#060606] overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-green-500/5 via-transparent to-red-500/5" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3">
              <motion.span
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="text-2xl"
              >
                🔥
              </motion.span>
              <div>
                <div className="text-xs uppercase tracking-[.35em] text-red-400 mb-1">
                  Limited Time
                </div>
                <div className="text-3xl md:text-4xl font-black uppercase">
                  Flash Deals
                </div>
              </div>
            </div>
          </motion.div>
          <div className="flex items-center gap-3">
            <span className="text-white/40 text-xs uppercase tracking-widest">
              Ends in
            </span>
            <Countdown />
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {deals.map((d, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -6, scale: 1.04 }}
              className="relative group rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl p-5 text-center overflow-hidden cursor-pointer"
            >
              {/* Discount badge */}
              <div className="absolute top-3 right-3 bg-red-500 text-white text-[9px] font-black px-2 py-0.5 rounded-full tracking-widest">
                -{d.discount}
              </div>

              <div className="text-4xl mb-3">{d.emoji}</div>
              <div className="text-white font-bold text-sm mb-1">{d.name}</div>
              <div className="text-green-400 font-black">{d.price}</div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="mt-4 w-full py-2 rounded-full border border-green-400/30 text-green-400 text-[10px] uppercase tracking-widest hover:bg-green-400 hover:text-black transition-all duration-300"
              >
                Add +
              </motion.button>

              {/* Shine */}
              <motion.div
                initial={{ x: "-120%" }}
                whileHover={{ x: "120%" }}
                transition={{ duration: 0.7 }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12 pointer-events-none"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
