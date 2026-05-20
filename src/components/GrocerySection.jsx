/* eslint-disable react-hooks/purity */
import { motion } from "framer-motion";

const groceryItems = [
  {
    title: "Fresh Fruits",
    desc: "Organic apples, oranges, bananas and tropical freshness.",
    img: "/images/fruits.webp",
    glow: "from-green-400/20 to-lime-300/10",
  },

  {
    title: "Farm Vegetables",
    desc: "Healthy green vegetables directly from premium farms.",
    img: "/images/veg.webp",
    glow: "from-emerald-400/20 to-green-500/10",
  },

  {
    title: "Daily Essentials",
    desc: "Luxury grocery essentials for smart everyday living.",
    img: "/images/essentials.webp",
    glow: "from-yellow-300/20 to-orange-400/10",
  },

  {
    title: "Fresh Dairy",
    desc: "Milk, butter, cheese and creamy healthy products.",
    img: "/images/cheese.webp",
    glow: "from-blue-300/20 to-cyan-400/10",
  },

  {
    title: "Bakery Items",
    desc: "Warm breads, soft pastries and premium baked items.",
    img: "/images/bread.webp",
    glow: "from-orange-300/20 to-yellow-400/10",
  },

  {
    title: "Healthy Snacks",
    desc: "Crispy healthy snacks with modern grocery experience.",
    img: "/images/snacks.webp",
    glow: "from-pink-400/20 to-red-400/10",
  },

  {
    title: "Organic Products",
    desc: "Eco-friendly premium organic lifestyle grocery products.",
    img: "/images/products.webp",
    glow: "from-lime-300/20 to-green-400/10",
  },

  {
    title: "Smart Basket",
    desc: "Futuristic grocery shopping with premium smart packaging.",
    img: "/images/grocery basket.webp",
    glow: "from-purple-400/20 to-indigo-500/10",
  },
];

const floatingTags = [
  "Fresh Fruits",
  "Organic Vegetables",
  "Luxury Grocery",
  "Healthy Dairy",
  "Daily Essentials",
  "Smart Shopping",
  "Farm Fresh",
  "Premium Quality",
];

const Groceries = () => {
  return (
    <section
      id="groceries"
      className="
        relative
        overflow-hidden
        bg-[#040404]
        py-24 sm:py-32
        text-white
      "
    >
      {/* ================= BACKGROUND ================= */}

      {/* cinematic glow */}
      <div className="absolute -top-40 -left-32 w-[450px] h-[450px] bg-green-500/15 blur-[140px] rounded-full" />

      <div className="absolute -bottom-40 -right-32 w-[450px] h-[450px] bg-orange-500/10 blur-[140px] rounded-full" />

      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-white/[0.03] blur-[180px] rounded-full" />

      {/* futuristic grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.08) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.08) 1px,transparent 1px)",
          backgroundSize: "70px 70px",
        }}
      />

      {/* particles */}
      {[...Array(22)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1.5 h-1.5 rounded-full bg-white/30"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -120],
            opacity: [0, 1, 0],
            scale: [0.5, 1.2, 0.5],
          }}
          transition={{
            duration: 5 + Math.random() * 5,
            repeat: Infinity,
            delay: Math.random() * 5,
          }}
        />
      ))}

      {/* floating grocery images */}

      <motion.img
        src="/images/fruits.webp"
        className="
          absolute
          top-12
          left-4 sm:left-10
          w-28 sm:w-40
          opacity-[0.12]
          rounded-full
          pointer-events-none
        "
        animate={{
          y: [0, -25, 0],
          rotate: [0, 8, -8, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
        }}
      />

      <motion.img
        src="/images/veg.webp"
        className="
          absolute
          bottom-20
          right-4 sm:right-12
          w-32 sm:w-48
          opacity-[0.12]
          rounded-full
          pointer-events-none
        "
        animate={{
          y: [0, 30, 0],
          rotate: [0, -10, 10, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
        }}
      />

      {/* ================= HEADER ================= */}

      <div className="relative z-10 text-center px-5 sm:px-6">
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="
            uppercase
            tracking-[0.4em]
            text-[10px] sm:text-xs
            text-green-200/70
          "
        >
          Futuristic Grocery Experience
        </motion.span>

        <motion.h2
          initial={{
            opacity: 0,
            y: 100,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 1,
          }}
          viewport={{ once: true }}
          className="
            mt-6
            uppercase
            font-black
            leading-[0.9]
            tracking-tight
          "
          style={{
            fontSize: "clamp(3rem,8vw,7rem)",
          }}
        >
          Smart
          <br />
          Groceries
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
          className="
            mt-8
            max-w-3xl
            mx-auto
            text-white/60
            text-sm sm:text-base lg:text-lg
            leading-relaxed
          "
        >
          Discover cinematic grocery shopping with floating visuals, futuristic
          layers, premium fresh products and immersive luxury interaction design
          crafted for next-generation shopping experiences.
        </motion.p>
      </div>

      {/* ================= MOVING TAGS ================= */}

      <div className="relative z-10 mt-12 overflow-hidden">
        <motion.div
          animate={{
            x: ["0%", "-100%"],
          }}
          transition={{
            duration: 24,
            repeat: Infinity,
            ease: "linear",
          }}
          className="
            flex
            gap-14 sm:gap-20
            whitespace-nowrap
            uppercase
            text-[11px] sm:text-sm
            tracking-[0.3em]
            text-green-100/40
          "
        >
          {[...floatingTags, ...floatingTags].map((tag, i) => (
            <span key={i}>✦ {tag}</span>
          ))}
        </motion.div>
      </div>

      {/* ================= CARDS ================= */}

      <div
        className="
          relative z-10
          max-w-7xl
          mx-auto
          px-5 sm:px-6
          mt-20
          grid
          grid-cols-1
          sm:grid-cols-2
          xl:grid-cols-4
          gap-6 sm:gap-8
        "
      >
        {groceryItems.map((item, i) => (
          <motion.div
            key={i}
            initial={{
              opacity: 0,
              y: 120,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
              delay: i * 0.1,
            }}
            viewport={{ once: true }}
            whileHover={{
              y: -12,
              scale: 1.03,
              rotateX: -5,
              rotateY: 5,
            }}
            className="
              group
              relative
              overflow-hidden
              rounded-[32px]
              border
              border-white/10
              bg-white/[0.04]
              backdrop-blur-2xl
              min-h-[470px]
            "
            style={{
              transformStyle: "preserve-3d",
              perspective: "1200px",
            }}
          >
            {/* glow */}
            <div
              className={`
                absolute inset-0
                bg-gradient-to-b
                ${item.glow}
                opacity-0
                group-hover:opacity-100
                blur-3xl
                transition-all
                duration-700
              `}
            />

            {/* image */}
            <div className="relative h-[280px] overflow-hidden">
              <motion.img
                src={item.img}
                alt={item.title}
                className="
                  w-full
                  h-full
                  object-cover
                "
                whileHover={{
                  scale: 1.12,
                  rotate: 2,
                }}
                transition={{
                  duration: 0.7,
                }}
              />

              {/* overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

              {/* orb */}
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                }}
                className="
                  absolute
                  top-5
                  right-5
                  w-20
                  h-20
                  rounded-full
                  bg-white/10
                  blur-2xl
                "
              />

              {/* light line */}
              <motion.div
                animate={{
                  opacity: [0.2, 0.6, 0.2],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                }}
                className="
                  absolute
                  top-0
                  left-6
                  w-2
                  h-36
                  bg-white/20
                  blur-xl
                  rounded-full
                "
              />
            </div>

            {/* content */}
            <div className="relative z-10 p-6 sm:p-7">
              <h3
                className="
                  text-2xl sm:text-3xl
                  font-black
                  tracking-tight
                "
              >
                {item.title}
              </h3>

              <p
                className="
                  mt-4
                  text-white/60
                  leading-relaxed
                  text-sm sm:text-base
                "
              >
                {item.desc}
              </p>

              <motion.button
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 0 35px rgba(74,222,128,0.35)",
                }}
                whileTap={{
                  scale: 0.95,
                }}
                className="
                  mt-7
                  px-6
                  py-3
                  rounded-full
                  bg-white
                  text-black
                  uppercase
                  text-xs
                  tracking-[0.25em]
                  font-bold
                "
              >
                Add To Cart
              </motion.button>
            </div>

            {/* shine */}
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
              className="
                absolute
                top-0
                left-0
                w-32
                h-full
                bg-gradient-to-r
                from-transparent
                via-white/20
                to-transparent
                skew-x-12
              "
            />
          </motion.div>
        ))}
      </div>

      {/* ================= BIG MOVING TEXT ================= */}

      <div className="relative z-10 mt-24 overflow-hidden">
        <motion.div
          animate={{
            x: ["0%", "-100%"],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear",
          }}
          className="
            flex
            whitespace-nowrap
            gap-20
            text-[clamp(2rem,6vw,6rem)]
            font-black
            uppercase
            text-white/[0.05]
          "
        >
          {[...Array(6)].map((_, i) => (
            <span key={i}>
              ✦ Fresh Fruits ✦ Organic Vegetables ✦ Smart Grocery ✦
            </span>
          ))}
        </motion.div>
      </div>

      {/* ================= FOOTER NOTE ================= */}

      <motion.div
        initial={{
          opacity: 0,
          y: 50,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 1,
        }}
        viewport={{ once: true }}
        className="
          relative z-10
          mt-20
          flex
          justify-center
          px-5
        "
      >
        <div
          className="
            relative
            overflow-hidden
            max-w-4xl
            w-full
            rounded-[35px]
            border
            border-white/10
            bg-white/[0.04]
            backdrop-blur-2xl
            p-8 sm:p-10
          "
        >
          <div className="absolute -top-20 -right-20 w-60 h-60 bg-green-400/10 blur-[120px] rounded-full" />

          <motion.div
            animate={{
              x: ["-100%", "220%"],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "linear",
            }}
            className="
              absolute
              top-0
              left-0
              w-40
              h-full
              bg-gradient-to-r
              from-transparent
              via-white/10
              to-transparent
              skew-x-12
            "
          />

          <motion.div
            animate={{
              rotate: [0, 10, -10, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
            }}
            className="text-5xl"
          >
            🛒
          </motion.div>

          <h3
            className="
              mt-6
              text-3xl sm:text-5xl
              font-black
              uppercase
              leading-tight
            "
          >
            Freshness Meets
            <span className="text-green-300"> Innovation</span>
          </h3>

          <p
            className="
              mt-6
              text-white/60
              leading-relaxed
              text-sm sm:text-lg
            "
          >
            Premium grocery products designed with futuristic shopping
            aesthetics, immersive visuals, cinematic interaction and luxury
            modern motion experience.
          </p>
        </div>
      </motion.div>

      {/* bottom fade */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black to-transparent" />
    </section>
  );
};

export default Groceries;
