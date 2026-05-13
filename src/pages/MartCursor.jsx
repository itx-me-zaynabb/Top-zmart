import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

export default function MartCursor() {
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);

  // ================= MAIN SPRINGS =================

  const dx = useSpring(x, {
    stiffness: 700,
    damping: 35,
  });

  const dy = useSpring(y, {
    stiffness: 700,
    damping: 35,
  });

  const rx = useSpring(x, {
    stiffness: 120,
    damping: 24,
  });

  const ry = useSpring(y, {
    stiffness: 120,
    damping: 24,
  });

  const tx = useSpring(x, {
    stiffness: 55,
    damping: 18,
  });

  const ty = useSpring(y, {
    stiffness: 55,
    damping: 18,
  });

  // ================= STATES =================

  const [hover, setHover] = useState(false);
  const [click, setClick] = useState(false);

  const [particles, setParticles] = useState([]);

  useEffect(() => {
    let id = 0;

    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);

      // particles
      if (Math.random() > 0.72) {
        const particle = {
          id: id++,
          x: e.clientX,
          y: e.clientY,
        };

        setParticles((prev) => [...prev.slice(-14), particle]);

        setTimeout(() => {
          setParticles((prev) => prev.filter((p) => p.id !== particle.id));
        }, 700);
      }
    };

    const down = () => setClick(true);
    const up = () => setClick(false);

    const enter = () => {
      setHover(true);
    };

    const leave = () => {
      setHover(false);
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseup", up);

    const targets = document.querySelectorAll("button, a, [data-cursor]");

    targets.forEach((el) => {
      el.addEventListener("mouseenter", enter);
      el.addEventListener("mouseleave", leave);
    });

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", down);
      window.removeEventListener("mouseup", up);

      targets.forEach((el) => {
        el.removeEventListener("mouseenter", enter);
        el.removeEventListener("mouseleave", leave);
      });
    };
  }, []);

  return (
    <>
      {/* ================= TRAIL PARTICLES ================= */}

      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="fixed pointer-events-none z-[9995] rounded-full"
          style={{
            left: p.x,
            top: p.y,
            translateX: "-50%",
            translateY: "-50%",
            background:
              "radial-gradient(circle, rgba(74,222,128,0.9), rgba(74,222,128,0))",
          }}
          initial={{
            width: 12,
            height: 12,
            opacity: 0.8,
            scale: 1,
          }}
          animate={{
            width: 0,
            height: 0,
            opacity: 0,
            scale: 0,
          }}
          transition={{
            duration: 0.7,
            ease: "easeOut",
          }}
        />
      ))}

      {/* ================= OUTER NEON RING ================= */}

      <motion.div
        className="fixed pointer-events-none z-[9998] rounded-full"
        style={{
          x: rx,
          y: ry,
          translateX: "-50%",
          translateY: "-50%",
          border: "1px solid rgba(74,222,128,0.45)",
          boxShadow:
            "0 0 20px rgba(74,222,128,0.35), inset 0 0 20px rgba(74,222,128,0.12)",
          backdropFilter: "blur(6px)",
        }}
        animate={{
          width: hover ? 62 : click ? 26 : 42,
          height: hover ? 62 : click ? 26 : 42,
          opacity: hover ? 1 : 0.75,
          borderColor: hover ? "rgba(74,222,128,1)" : "rgba(74,222,128,0.45)",
        }}
        transition={{
          duration: 0.28,
          ease: [0.22, 1, 0.36, 1],
        }}
      />

      {/* ================= SECOND GLOW ================= */}

      <motion.div
        className="fixed pointer-events-none z-[9997] rounded-full"
        style={{
          x: tx,
          y: ty,
          translateX: "-50%",
          translateY: "-50%",
          background: "rgba(74,222,128,0.08)",
          filter: "blur(10px)",
        }}
        animate={{
          width: hover ? 120 : 90,
          height: hover ? 120 : 90,
          opacity: hover ? 0.9 : 0.45,
        }}
        transition={{
          duration: 0.5,
        }}
      />

      {/* ================= CENTER DOT ================= */}

      <motion.div
        className="fixed pointer-events-none z-[9999] rounded-full"
        style={{
          x: dx,
          y: dy,
          translateX: "-50%",
          translateY: "-50%",
          background:
            "radial-gradient(circle, #d9f99d 0%, #22c55e 55%, #166534 100%)",
          boxShadow:
            "0 0 12px rgba(74,222,128,1), 0 0 30px rgba(74,222,128,0.7)",
        }}
        animate={{
          width: hover ? 10 : click ? 16 : 8,
          height: hover ? 10 : click ? 16 : 8,
        }}
        transition={{
          duration: 0.15,
        }}
      />

      {/* ================= ROTATING SCAN RING ================= */}

      <motion.div
        className="fixed pointer-events-none z-[9996] rounded-full"
        style={{
          x: rx,
          y: ry,
          translateX: "-50%",
          translateY: "-50%",
          borderTop: "1px solid rgba(74,222,128,0.9)",
          borderLeft: "1px solid transparent",
          borderRight: "1px solid transparent",
          borderBottom: "1px solid transparent",
        }}
        animate={{
          rotate: 360,
          width: hover ? 78 : 56,
          height: hover ? 78 : 56,
        }}
        transition={{
          rotate: {
            duration: 4,
            repeat: Infinity,
            ease: "linear",
          },
          width: {
            duration: 0.3,
          },
          height: {
            duration: 0.3,
          },
        }}
      />

      {/* ================= CLICK PULSE ================= */}

      {click && (
        <motion.div
          className="fixed pointer-events-none z-[9994] rounded-full border border-green-400/40"
          style={{
            x: dx,
            y: dy,
            translateX: "-50%",
            translateY: "-50%",
          }}
          initial={{
            width: 10,
            height: 10,
            opacity: 0.8,
          }}
          animate={{
            width: 120,
            height: 120,
            opacity: 0,
          }}
          transition={{
            duration: 0.6,
            ease: "easeOut",
          }}
        />
      )}
    </>
  );
}
