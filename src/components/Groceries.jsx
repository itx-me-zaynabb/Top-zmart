/* eslint-disable react-hooks/purity */
/* ===========================
   Categories.jsx
=========================== */

import { motion } from "framer-motion";

const categories = [
  {
    title: "Grocery",
    subtitle: "Fresh Smart Essentials",
    img: "/images/furustic grocery.jfif",
    glow: "from-green-500/30",
    border: "hover:border-green-400/40",
  },

  {
    title: "Bakery",
    subtitle: "Warm & Sweet Experience",
    img: "/images/bread.webp",
    glow: "from-orange-300/30",
    border: "hover:border-orange-300/40",
  },

  {
    title: "Pizza",
    subtitle: "Hot & Cinematic Flavors",
    img: "/images/pizza.webp",
    glow: "from-red-500/30",
    border: "hover:border-red-400/40",
  },
];

const Categories = () => {
  // 🔥 smooth scroll to groceries section
  const handleExplore = () => {
    const groceriesSection = document.getElementById("groceries");

    if (groceriesSection) {
      groceriesSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <section
      id="categories"
      className="relative overflow-hidden bg-black py-20 sm:py-24 lg:py-32 text-white"
    >
      {/* BACKGROUND */}

      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] sm:w-[700px] h-[500px] sm:h-[700px] bg-white/5 blur-[140px] sm:blur-[180px] rounded-full" />

      <div className="absolute -top-40 -left-24 w-72 sm:w-[450px] h-72 sm:h-[450px] bg-green-500/10 blur-[120px] rounded-full" />

      <div className="absolute -bottom-40 -right-24 w-72 sm:w-[450px] h-72 sm:h-[450px] bg-red-500/10 blur-[120px] rounded-full" />

      {/* GRID */}

      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.08) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.08) 1px,transparent 1px)",
          backgroundSize: "70px 70px",
        }}
      />

      {/* PARTICLES */}

      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1.5 h-1.5 rounded-full bg-white/30"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -80, 0],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 5 + Math.random() * 3,
            repeat: Infinity,
            delay: Math.random() * 4,
          }}
        />
      ))}

      {/* HEADING */}

      <div className="relative z-10 text-center px-5 sm:px-6">
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="uppercase tracking-[0.3em] sm:tracking-[0.4em] text-[10px] sm:text-xs text-white/50"
        >
          Premium Shopping Universe
        </motion.span>

        <motion.h2
          initial={{
            opacity: 0,
            y: 80,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 1,
          }}
          viewport={{ once: true }}
          className="mt-5 sm:mt-6 uppercase font-black leading-[0.9] tracking-tight"
          style={{
            fontSize: "clamp(2.8rem,10vw,7rem)",
          }}
        >
          Explore
          <br />
          Worlds
        </motion.h2>

        <motion.p
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 0.2,
          }}
          viewport={{ once: true }}
          className="mt-6 sm:mt-8 max-w-2xl mx-auto text-white/60 text-sm sm:text-base lg:text-lg leading-relaxed"
        >
          Enter futuristic grocery, bakery and pizza environments crafted with
          cinematic visuals, luxury motion design and immersive interaction.
        </motion.p>
      </div>

      {/* CARDS */}

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 mt-16 sm:mt-20 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8">
        {categories.map((item, index) => (
          <motion.div
            key={index}
            initial={{
              opacity: 0,
              y: 100,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
              delay: index * 0.12,
            }}
            viewport={{ once: true }}
            whileHover={{
              y: -10,
              scale: 1.02,
            }}
            className={`group relative overflow-hidden rounded-[28px] sm:rounded-[35px] border border-white/10 ${item.border} bg-white/[0.04] backdrop-blur-2xl min-h-[450px] sm:min-h-[520px] lg:min-h-[620px]`}
          >
            {/* GLOW */}

            <div
              className={`absolute inset-0 bg-gradient-to-b ${item.glow} to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700 blur-3xl`}
            />

            {/* IMAGE */}

            <motion.div
              animate={{
                scale: [1, 1.05, 1],
              }}
              transition={{
                duration: 10,
                repeat: Infinity,
              }}
              className="absolute inset-0"
            >
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-full object-cover scale-110 opacity-80"
              />
            </motion.div>

            {/* OVERLAY */}

            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

            {/* ORB */}

            <motion.div
              animate={{
                y: [0, -20, 0],
                x: [0, 10, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
              }}
              className="absolute top-6 sm:top-8 right-6 sm:right-8 w-20 sm:w-24 h-20 sm:h-24 rounded-full bg-white/10 blur-2xl"
            />

            {/* ROTATING RING */}

            <motion.div
              animate={{
                rotate: 360,
              }}
              transition={{
                duration: 14,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute top-5 sm:top-6 left-5 sm:left-6 w-16 sm:w-20 h-16 sm:h-20 rounded-full border border-white/10"
            />

            {/* CONTENT */}

            <div className="relative z-20 h-full flex flex-col justify-end p-6 sm:p-8 md:p-10">
              <span className="text-5xl sm:text-6xl md:text-7xl font-black text-white/20">
                0{index + 1}
              </span>

              <h3 className="mt-4 text-2xl sm:text-3xl md:text-4xl font-black uppercase">
                {item.title}
              </h3>

              <p className="mt-4 text-white/60 leading-relaxed text-sm sm:text-base">
                {item.subtitle}
              </p>

              {/* BUTTON */}

              <motion.button
                onClick={handleExplore}
                whileHover={{
                  scale: 1.05,
                }}
                whileTap={{
                  scale: 0.95,
                }}
                className="mt-7 sm:mt-8 w-fit px-6 sm:px-7 py-3 sm:py-3.5 rounded-full border border-white/15 bg-white/10 backdrop-blur-md text-[11px] sm:text-xs md:text-sm uppercase tracking-[0.2em] hover:bg-white hover:text-black duration-500"
              >
                Explore
              </motion.button>
            </div>

            {/* SHINE */}

            <motion.div
              initial={{
                x: "-120%",
              }}
              whileHover={{
                x: "120%",
              }}
              transition={{
                duration: 1,
              }}
              className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12"
            />
          </motion.div>
        ))}
      </div>

      {/* MOVING TEXT */}

      <div className="relative z-10 mt-20 sm:mt-24 overflow-hidden">
        <motion.div
          animate={{
            x: ["0%", "-100%"],
          }}
          transition={{
            duration: 26,
            repeat: Infinity,
            ease: "linear",
          }}
          className="flex whitespace-nowrap gap-14 sm:gap-20 text-[clamp(1.5rem,6vw,6rem)] font-black uppercase text-white/[0.05]"
        >
          {[...Array(6)].map((_, i) => (
            <span key={i}>✦ Grocery ✦ Bakery ✦ Pizza ✦ Smart Shopping ✦</span>
          ))}
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-32 bg-linear-to-t from-black to-transparent" />
    </section>
  );
};

export default Categories;
