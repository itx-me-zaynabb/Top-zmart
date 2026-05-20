import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

export default function MartCursor() {
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);

  const dx = useSpring(x, { stiffness: 600, damping: 30 });
  const dy = useSpring(y, { stiffness: 600, damping: 30 });
  const rx = useSpring(x, { stiffness: 100, damping: 22 });
  const ry = useSpring(y, { stiffness: 100, damping: 22 });

  const [big, setBig] = useState(false);
  const [clicked, setClicked] = useState(false);

  useEffect(() => {
    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    const down = () => setClicked(true);
    const up = () => setClicked(false);
    const enter = () => setBig(true);
    const leave = () => setBig(false);

    window.addEventListener("mousemove", move);
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseup", up);
    document.querySelectorAll("button,a").forEach((el) => {
      el.addEventListener("mouseenter", enter);
      el.addEventListener("mouseleave", leave);
    });

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", down);
      window.removeEventListener("mouseup", up);
    };
  }, []);

  return (
    <>
      {/* Outer ring */}
      <motion.div
        className="fixed z-[9997] pointer-events-none rounded-full border"
        style={{ x: rx, y: ry, translateX: "-50%", translateY: "-50%" }}
        animate={{
          width: big ? 64 : clicked ? 22 : 40,
          height: big ? 64 : clicked ? 22 : 40,
          borderColor: big
            ? "rgba(74,222,128,0.9)"
            : clicked
              ? "rgba(255,255,255,0.9)"
              : "rgba(74,222,128,0.45)",
          borderRadius: big ? "12px" : "50%",
        }}
        transition={{ duration: 0.28 }}
      />

      {/* Glow ring */}
      <motion.div
        className="fixed z-[9996] pointer-events-none rounded-full border border-green-400/12"
        style={{ x: rx, y: ry, translateX: "-50%", translateY: "-50%" }}
        animate={{
          width: big ? 90 : 60,
          height: big ? 90 : 60,
          opacity: big ? 1 : 0.45,
        }}
        transition={{ duration: 0.4 }}
      />

      {/* Dot */}
      <motion.div
        className="fixed z-[9999] pointer-events-none rounded-full"
        style={{
          x: dx,
          y: dy,
          translateX: "-50%",
          translateY: "-50%",
          background: "radial-gradient(circle,#a3e635,#22c55e)",
          boxShadow:
            "0 0 10px rgba(74,222,128,0.9), 0 0 20px rgba(74,222,128,0.4)",
        }}
        animate={{
          width: big ? 0 : clicked ? 14 : 8,
          height: big ? 0 : clicked ? 14 : 8,
        }}
        transition={{ duration: 0.18 }}
      />

      {/* Click ripple */}
      {clicked && (
        <motion.div
          className="fixed z-[9994] pointer-events-none rounded-full border border-green-400/40"
          style={{ x: dx, y: dy, translateX: "-50%", translateY: "-50%" }}
          initial={{ width: 10, height: 10, opacity: 0.8 }}
          animate={{ width: 80, height: 80, opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        />
      )}
    </>
  );
}
