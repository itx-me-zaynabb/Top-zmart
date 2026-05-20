import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

function Counter({ target, suffix = "" }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = target / 60;
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

const stats = [
  { num: 50000, suffix: "+", label: "Happy Customers", icon: "😊" },
  { num: 1200, suffix: "+", label: "Products Listed", icon: "📦" },
  { num: 99, suffix: "%", label: "Fresh Guarantee", icon: "✅" },
  { num: 30, suffix: "min", label: "Avg Delivery", icon: "⚡" },
];

export default function Stats() {
  return (
    <section className="relative py-20 bg-black overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-green-500/5 via-transparent to-green-500/5" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-green-500/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-green-500/30 to-transparent" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: i * 0.1 }}
            className="text-center group"
          >
            <motion.div
              whileHover={{ scale: 1.1, rotate: [0, -10, 10, 0] }}
              className="text-3xl mb-3 cursor-default"
            >
              {s.icon}
            </motion.div>
            <div className="text-3xl md:text-5xl font-black text-green-400 mb-2">
              <Counter target={s.num} suffix={s.suffix} />
            </div>
            <div className="text-white/50 text-xs uppercase tracking-[.2em]">
              {s.label}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
