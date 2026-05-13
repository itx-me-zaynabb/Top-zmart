import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const RING1 = ["🛒", "🍕", "🍎"];
const RING2 = ["🥐", "🧁", "🥩", "🌽"];
const RING3 = ["🧄", "🍊", "🥚"];

// ================= ORBIT RING =================
function OrbitRing({ size, duration, items, reverse = false, itemSize = 30 }) {
  return (
    <motion.div
      className="absolute rounded-full"
      style={{
        width: size,
        height: size,
        border: "1px solid rgba(255,255,255,0.08)",
      }}
      animate={{ rotate: reverse ? -360 : 360 }}
      transition={{
        duration,
        repeat: Infinity,
        ease: "linear",
      }}
    >
      {items.map((emoji, i) => {
        const angle = (i / items.length) * 2 * Math.PI;
        const r = size / 2;

        const x = r + r * Math.cos(angle) - itemSize / 2;
        const y = r + r * Math.sin(angle) - itemSize / 2;

        return (
          <motion.div
            key={i}
            className="absolute flex items-center justify-center rounded-full"
            style={{
              width: itemSize,
              height: itemSize,
              left: x,
              top: y,
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.08)",
              backdropFilter: "blur(10px)",
              fontSize: itemSize * 0.52,
            }}
            animate={{ rotate: reverse ? 360 : -360 }}
            transition={{
              duration,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            {emoji}
          </motion.div>
        );
      })}
    </motion.div>
  );
}

// ================= MAGNETIC TEXT =================
function MagneticLetter({ char, delay }) {
  const ref = useRef(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const sx = useSpring(x, { stiffness: 260, damping: 18 });
  const sy = useSpring(y, { stiffness: 260, damping: 18 });

  useEffect(() => {
    const move = (e) => {
      if (!ref.current) return;

      const rect = ref.current.getBoundingClientRect();

      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;

      const dist = Math.hypot(e.clientX - cx, e.clientY - cy);

      if (dist < 80) {
        x.set((e.clientX - cx) * 0.3);
        y.set((e.clientY - cy) * 0.3);
      } else {
        x.set(0);
        y.set(0);
      }
    };

    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <motion.span
      ref={ref}
      style={{ x: sx, y: sy, display: "inline-block" }}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
    >
      {char === " " ? "\u00A0" : char}
    </motion.span>
  );
}

function MagneticText({ text }) {
  return (
    <span className="inline-flex flex-wrap justify-center">
      {text.split("").map((ch, i) => (
        <MagneticLetter key={i} char={ch} delay={i * 0.03} />
      ))}
    </span>
  );
}

// ================= GLITCH TEXT =================
function GlitchText({ text }) {
  const [g, setG] = useState(false);

  useEffect(() => {
    const id = setInterval(() => {
      setG(true);
      setTimeout(() => setG(false), 150);
    }, 3500);

    return () => clearInterval(id);
  }, []);

  return (
    <span className="relative inline-block">
      {text}

      {g && (
        <>
          <span
            className="absolute inset-0 text-green-400/70"
            style={{ transform: "translateX(-2px)" }}
          >
            {text}
          </span>
          <span
            className="absolute inset-0 text-red-400/60"
            style={{ transform: "translateX(2px)" }}
          >
            {text}
          </span>
        </>
      )}
    </span>
  );
}

// ================= HERO =================
export default function Hero() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotX = useSpring(useTransform(mouseY, [0, 800], [3, -3]), {
    stiffness: 50,
    damping: 20,
  });

  const rotY = useSpring(useTransform(mouseX, [0, 1400], [-3, 3]), {
    stiffness: 50,
    damping: 20,
  });

  useEffect(() => {
    const move = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <section className="relative h-screen overflow-hidden bg-black flex items-center justify-center px-4">
      {/* BACKGROUND IMAGE (mobile optimized) */}
      <motion.img
        src="/images/cart2.webp"
        className="absolute inset-0 w-full h-full object-cover opacity-60 scale-105"
        animate={{ scale: [1, 1.03, 1] }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      <div className="absolute inset-0 bg-black/50" />

      {/* ORBIT WRAPPER (RESPONSIVE FIX) */}
      <motion.div
        style={{
          rotateX: rotX,
          rotateY: rotY,
          transformPerspective: 1000,
        }}
        className="
          absolute
          top-1/2 left-1/2
          -translate-x-1/2 -translate-y-1/2
          flex items-center justify-center
          w-[320px] sm:w-[450px] md:w-[650px]
          h-[320px] sm:h-[450px] md:h-[650px]
        "
      >
        <OrbitRing size={260} duration={18} items={RING1} itemSize={28} />
        <OrbitRing
          size={360}
          duration={28}
          items={RING2}
          reverse
          itemSize={26}
        />
        <OrbitRing size={460} duration={40} items={RING3} itemSize={24} />
      </motion.div>

      {/* CONTENT */}
      <motion.div
        style={{ rotateX: rotX, rotateY: rotY }}
        className="relative z-10 text-center"
      >
        <h1 className="text-white font-black uppercase leading-tight">
          <div className="text-4xl sm:text-6xl md:text-8xl">
            <MagneticText text="SMART" />
          </div>

          <div
            className="text-transparent text-4xl sm:text-6xl md:text-8xl"
            style={{ WebkitTextStroke: "1px rgba(255,255,255,0.3)" }}
          >
            <GlitchText text="SHOPPING" />
          </div>
        </h1>

        <p className="mt-6 text-white/60 max-w-md mx-auto text-sm sm:text-base">
          Grocery, Bakery & Pizza Experience Reimagined With Futuristic Motion
        </p>

        <div className="mt-8 flex gap-3 justify-center flex-wrap">
          <button className="px-6 py-3 bg-white text-black rounded-full text-sm font-bold">
            Explore
          </button>
          <button className="px-6 py-3 border border-white/20 text-white/70 rounded-full text-sm">
            Menu
          </button>
        </div>
      </motion.div>

      {/* bottom fade */}
      <div className="absolute bottom-0 w-full h-24 bg-gradient-to-t from-black to-transparent" />
    </section>
  );
}
