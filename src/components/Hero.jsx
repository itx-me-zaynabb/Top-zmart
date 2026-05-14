/* eslint-disable react-hooks/purity */
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect } from "react";

const RING1 = ["🛒", "🍕", "🍎"];
const RING2 = ["🥐", "🧁", "🥩", "🌽"];
const RING3 = ["🧄", "🍊", "🥚"];

// ================= ORBIT RING =================
function OrbitRing({
  size,
  duration,
  items,
  reverse = false,
  itemSize = 34,
  depth = 0,
}) {
  return (
    <motion.div
      className="absolute rounded-full"
      style={{
        width: size,
        height: size,
        border: "1px solid rgba(255,255,255,0.08)",
        transformStyle: "preserve-3d",
        transform: `translateZ(${depth}px)`,
      }}
      animate={{
        rotate: reverse ? -360 : 360,
      }}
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
              background: "rgba(255,255,255,0.08)",
              border: "1px solid rgba(255,255,255,0.12)",
              backdropFilter: "blur(16px)",
              boxShadow:
                "0 0 25px rgba(255,255,255,0.08), inset 0 0 20px rgba(255,255,255,0.05)",
              fontSize: itemSize * 0.52,
            }}
            animate={{
              rotate: reverse ? 360 : -360,
              y: [0, -8, 0],
            }}
            transition={{
              rotate: {
                duration,
                repeat: Infinity,
                ease: "linear",
              },
              y: {
                duration: 3 + i,
                repeat: Infinity,
              },
            }}
            whileHover={{
              scale: 1.15,
            }}
          >
            {emoji}
          </motion.div>
        );
      })}
    </motion.div>
  );
}

// ================= FLOATING TEXT =================
function FloatingText() {
  const words = [
    "SMART SHOPPING",
    "FRESH GROCERY",
    "PREMIUM BAKERY",
    "HOT PIZZA",
    "FUTURISTIC STORE",
    "LUXURY EXPERIENCE",
  ];

  return (
    <div className="absolute bottom-8 left-0 w-full overflow-hidden z-[12]">
      <motion.div
        animate={{
          x: ["0%", "-100%"],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear",
        }}
        className="
          flex
          whitespace-nowrap
          gap-16
          text-[clamp(1.5rem,4vw,4rem)]
          font-black
          uppercase
          text-white/[0.06]
        "
      >
        {[...words, ...words].map((word, i) => (
          <span key={i}>✦ {word}</span>
        ))}
      </motion.div>
    </div>
  );
}

// ================= HERO =================
export default function Hero() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // 3D rotation
  const rotateX = useSpring(useTransform(mouseY, [0, 800], [10, -10]), {
    stiffness: 80,
    damping: 25,
  });

  const rotateY = useSpring(useTransform(mouseX, [0, 1400], [-10, 10]), {
    stiffness: 80,
    damping: 25,
  });

  // glow follow
  const glowX = useTransform(mouseX, [0, 1400], [-120, 120]);
  const glowY = useTransform(mouseY, [0, 800], [-80, 80]);

  useEffect(() => {
    const move = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener("mousemove", move);

    return () => {
      window.removeEventListener("mousemove", move);
    };
  }, []);

  return (
    <section
      className="
        relative
        min-h-screen
        overflow-hidden
        bg-black
        flex
        items-center
        justify-center
        px-4
      "
    >
      {/* ================= BACKGROUND IMAGE ================= */}

      <motion.img
        src="/images/cart2.webp"
        className="
          absolute
          inset-0
          w-full
          h-full
          object-cover
          opacity-40
          scale-110
        "
        animate={{
          scale: [1.08, 1.14, 1.08],
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* overlay */}
      <div className="absolute inset-0 bg-black/65 z-[1]" />

      {/* gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black z-[2]" />

      {/* ================= GRID ================= */}

      <div
        className="absolute inset-0 opacity-[0.05] z-[2]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.08) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.08) 1px,transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* ================= GLOWS ================= */}

      {/* mouse glow */}
      <motion.div
        style={{
          x: glowX,
          y: glowY,
        }}
        className="
          absolute
          w-[500px]
          h-[500px]
          rounded-full
          bg-green-400/20
          blur-[140px]
          z-[2]
        "
      />

      {/* red glow */}
      <div
        className="
          absolute
          bottom-[-120px]
          right-[-100px]
          w-[400px]
          h-[400px]
          bg-red-500/20
          blur-[140px]
          rounded-full
          z-[2]
        "
      />

      {/* orange glow */}
      <div
        className="
          absolute
          top-[-100px]
          left-[-80px]
          w-[350px]
          h-[350px]
          bg-orange-500/20
          blur-[140px]
          rounded-full
          z-[2]
        "
      />

      {/* ================= PARTICLES ================= */}

      {[...Array(25)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1.5 h-1.5 bg-white/30 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -100],
            opacity: [0, 1, 0],
            scale: [0.5, 1.2, 0.5],
          }}
          transition={{
            duration: 4 + Math.random() * 5,
            repeat: Infinity,
            delay: Math.random() * 5,
          }}
        />
      ))}

      {/* ================= MAIN 3D SYSTEM ================= */}

      <motion.div
        style={{
          rotateX,
          rotateY,
          transformPerspective: 1800,
          transformStyle: "preserve-3d",
        }}
        className="
          absolute
          top-1/2
          left-1/2
          -translate-x-1/2
          -translate-y-1/2
          w-[320px]
          h-[320px]
          sm:w-[500px]
          sm:h-[500px]
          md:w-[760px]
          md:h-[760px]
          flex
          items-center
          justify-center
          z-[5]
        "
      >
        {/* OUTER */}
        <OrbitRing
          size={window.innerWidth < 640 ? 280 : 540}
          duration={40}
          items={RING3}
          itemSize={window.innerWidth < 640 ? 24 : 32}
          depth={-120}
        />

        {/* MIDDLE */}
        <OrbitRing
          size={window.innerWidth < 640 ? 210 : 390}
          duration={24}
          items={RING2}
          reverse
          itemSize={window.innerWidth < 640 ? 28 : 36}
          depth={40}
        />

        {/* INNER */}
        <OrbitRing
          size={window.innerWidth < 640 ? 140 : 250}
          duration={16}
          items={RING1}
          itemSize={window.innerWidth < 640 ? 32 : 42}
          depth={120}
        />

        {/* ================= CENTER CORE ================= */}

        <motion.div
          animate={{
            scale: [1, 1.08, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            scale: {
              duration: 4,
              repeat: Infinity,
            },
            rotate: {
              duration: 20,
              repeat: Infinity,
              ease: "linear",
            },
          }}
          className="
            absolute
            w-[110px]
            h-[110px]
            sm:w-[170px]
            sm:h-[170px]
            rounded-full
            border
            border-white/10
            bg-white/5
            backdrop-blur-3xl
            shadow-[0_0_80px_rgba(74,222,128,0.25)]
            overflow-hidden
          "
        >
          {/* inner glow */}
          <div className="absolute inset-0 bg-gradient-to-br from-green-400/20 to-transparent" />

          {/* rotating border */}
          <motion.div
            animate={{
              rotate: -360,
            }}
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: "linear",
            }}
            className="
              absolute
              inset-3
              rounded-full
              border
              border-dashed
              border-white/10
            "
          />

          {/* icon */}
          <div
            className="
              absolute
              inset-0
              flex
              items-center
              justify-center
              text-white
              text-3xl
              sm:text-5xl
            "
          >
            ⚡
          </div>
        </motion.div>
      </motion.div>

      {/* ================= CONTENT ================= */}

      <motion.div
        style={{
          rotateX,
          rotateY,
        }}
        className="relative z-[10] text-center px-4"
      >
        <motion.h1
          initial={{
            opacity: 0,
            y: 100,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 1,
          }}
          className="
            text-white
            uppercase
            font-black
            leading-[0.85]
            tracking-tight
          "
          style={{
            fontSize: "clamp(3.5rem,10vw,9rem)",
          }}
        >
          SMART
          <br />
          <span
            className="text-transparent"
            style={{
              WebkitTextStroke: "1.5px rgba(255,255,255,0.35)",
            }}
          >
            SHOPPING
          </span>
        </motion.h1>

        {/* subtitle */}
        <motion.p
          initial={{
            opacity: 0,
            y: 30,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 0.4,
          }}
          className="
            mt-6
            sm:mt-8
            max-w-xl
            mx-auto
            text-white/60
            text-sm
            sm:text-lg
            leading-relaxed
          "
        >
          Futuristic grocery, bakery & pizza experience with cinematic
          interaction, immersive motion, and next-generation visual depth.
        </motion.p>

        {/* buttons */}
        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 0.7,
          }}
          className="
            mt-8
            sm:mt-10
            flex
            flex-wrap
            justify-center
            gap-4
          "
        >
          {/* explore */}
          <motion.button
            onClick={() => {
              document
                .getElementById("categories")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            whileHover={{
              scale: 1.08,
              boxShadow: "0 0 40px rgba(74,222,128,0.45)",
            }}
            whileTap={{
              scale: 0.96,
            }}
            className="
              px-7
              sm:px-8
              py-3
              sm:py-4
              rounded-full
              bg-white
              text-black
              font-bold
              uppercase
              tracking-widest
              text-sm
            "
          >
            Explore
          </motion.button>

          {/* menu */}
          <motion.button
            onClick={() => {
              document
                .getElementById("categories")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            whileHover={{
              scale: 1.05,
              borderColor: "rgba(255,255,255,0.4)",
            }}
            whileTap={{
              scale: 0.96,
            }}
            className="
              px-7
              sm:px-8
              py-3
              sm:py-4
              rounded-full
              border
              border-white/15
              text-white/70
              uppercase
              tracking-widest
              text-sm
              backdrop-blur-xl
              bg-white/[0.03]
            "
          >
            View Menu
          </motion.button>
        </motion.div>
      </motion.div>

      {/* ================= FLOATING TEXT ================= */}

      <FloatingText />

      {/* ================= BOTTOM FADE ================= */}

      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black to-transparent z-[20]" />
    </section>
  );
}
