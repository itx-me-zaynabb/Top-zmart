/* eslint-disable react-hooks/purity */
import { motion } from "framer-motion";

const products = [
  {
    title: "Fresh Fruits",
    desc: "Organic & premium quality fruits directly from farms.",
    img: "images/fruits.webp",
  },
  {
    title: "Daily Essentials",
    desc: "Smart grocery essentials for modern living experience.",
    img: "images/essentials.webp",
  },
  {
    title: "Fresh Vegetables",
    desc: "Healthy green selections with natural freshness.",
    img: "images/veg.webp",
  },
  {
    title: "Dairy Products",
    desc: "Pure milk, cheese & daily dairy essentials.",
    img: "images/products.webp",
  },
  {
    title: "Healthy Snacks",
    desc: "Nutritious snacks for smart lifestyle.",
    img: "images/snacks.webp",
  },
];

const floatingText = [
  "SMART GROCERY",
  "FAST DELIVERY",
  "ORGANIC QUALITY",
  "PREMIUM PRODUCTS",
  "AI POWERED",
  "GREEN LIFESTYLE",
];

const GrocerySection = () => {
  return (
    <section className="relative min-h-screen bg-[#050505] overflow-hidden py-32 text-white">
      {/* ================= BACKGROUND ================= */}

      {/* Green cinematic glow */}
      <div className="absolute top-[-250px] left-[-200px] w-[750px] h-[750px] rounded-full bg-green-500/20 blur-[170px]" />
      <div className="absolute bottom-[-250px] right-[-200px] w-[700px] h-[700px] rounded-full bg-emerald-400/10 blur-[160px]" />

      {/* Center glow */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-[500px] h-[500px] bg-green-400/10 blur-[140px] rounded-full" />
      </div>

      {/* Grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,1) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,1) 1px,transparent 1px)",
          backgroundSize: "70px 70px",
        }}
      />

      {/* Floating scan light */}
      <motion.div
        animate={{ y: ["-100%", "100%"] }}
        transition={{
          repeat: Infinity,
          duration: 7,
          ease: "linear",
        }}
        className="absolute left-0 w-full h-40 bg-gradient-to-b from-transparent via-green-400/10 to-transparent blur-2xl"
      />

      {/* Floating particles */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1.5 h-1.5 rounded-full bg-green-300/40 blur-[1px]"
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
            duration: 5 + Math.random() * 3,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}

      {/* ================= SIDE TEXT ================= */}

      <motion.h1
        animate={{
          y: [0, -20, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
        }}
        className="absolute left-[-120px] top-[35%] rotate-[-90deg] text-[120px] font-black tracking-[15px] text-white/[0.03]"
      >
        ORGANIC
      </motion.h1>

      <motion.h1
        animate={{
          y: [0, 20, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
        }}
        className="absolute right-[-120px] bottom-[20%] rotate-90 text-[110px] font-black tracking-[15px] text-white/[0.03]"
      >
        GROCERY
      </motion.h1>

      {/* ================= RUNNING TEXT ================= */}

      <div className="relative z-10 mt-2 overflow-hidden border-y border-white/10 bg-white/[0.03] backdrop-blur-xl py-5">
        <motion.div
          animate={{
            x: ["0%", "-100%"],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "linear",
          }}
          className="flex gap-16 whitespace-nowrap"
        >
          {[...floatingText, ...floatingText].map((text, i) => (
            <span
              key={i}
              className="text-sm uppercase tracking-[0.4em] text-green-300/60"
            >
              ✦ {text}
            </span>
          ))}
        </motion.div>
      </div>

      {/* ================= HEADING ================= */}

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center mt-20">
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="uppercase tracking-[10px] text-green-300 text-sm"
        >
          Smart Grocery Experience
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mt-6 text-5xl md:text-7xl font-black uppercase leading-[0.9]"
        >
          Grocery <br /> Universe
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-8 max-w-2xl mx-auto text-white/70 text-lg"
        >
          Futuristic grocery experience with cinematic lighting, smart motion
          design and immersive product flow.
        </motion.p>
      </div>

      {/* ================= LEFT HERO VISUAL ================= */}

      <div className="relative z-10 max-w-7xl mx-auto px-6 mt-24 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          className="relative flex justify-center min-h-[750px]"
        >
          {/* main floating product */}
          <motion.img
            src="img"
            alt=""
            className="w-[500px] drop-shadow-[0_0_80px_rgba(34,197,94,0.35)]"
            animate={{
              y: [0, -18, 0],
              rotate: [0, 2, -2, 0],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
            }}
          />

          {/* glow core */}
          <div className="absolute w-[350px] h-[350px] bg-green-400/20 blur-[120px] rounded-full" />

          {/* floating mini cards */}
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="absolute top-8 left-0 bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-5"
          >
            <p className="text-green-300 text-xs uppercase tracking-widest">
              Organic
            </p>
            <h4 className="text-xl font-bold mt-1">Fresh Quality</h4>
          </motion.div>

          <motion.div
            animate={{ y: [0, 15, 0] }}
            transition={{ duration: 6, repeat: Infinity }}
            className="absolute bottom-12 right-0 bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-5"
          >
            <p className="text-green-300 text-xs uppercase tracking-widest">
              Fast Delivery
            </p>
            <h4 className="text-xl font-bold mt-1">Smart System</h4>
          </motion.div>

          {/* NEW CARD 1 */}
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 4.5, repeat: Infinity }}
            className="absolute top-[42%] -left-16 bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-5"
          >
            <p className="text-green-300 text-xs uppercase tracking-widest">
              AI Tracking
            </p>
            <h4 className="text-xl font-bold mt-1">Live Inventory</h4>
          </motion.div>

          {/* NEW CARD 2 */}
          <motion.div
            animate={{ y: [0, 18, 0] }}
            transition={{ duration: 5.5, repeat: Infinity }}
            className="absolute top-24 right-[-20px] bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-5"
          >
            <p className="text-green-300 text-xs uppercase tracking-widest">
              Premium Care
            </p>
            <h4 className="text-xl font-bold mt-1">Cold Storage</h4>
          </motion.div>

          {/* NEW CARD 3 */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="absolute bottom-[-10px] left-24 bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-5"
          >
            <p className="text-green-300 text-xs uppercase tracking-widest">
              Eco Friendly
            </p>
            <h4 className="text-xl font-bold mt-1">Green Packaging</h4>
          </motion.div>
        </motion.div>

        {/* ================= RIGHT CARDS ================= */}

        <div className="space-y-8">
          {products.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 120 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.15 }}
              whileHover={{
                scale: 1.04,
                rotateX: -6,
                rotateY: 6,
              }}
              className="group relative overflow-hidden rounded-[35px] border border-white/10 bg-white/[0.04] backdrop-blur-xl p-6"
              style={{
                transformStyle: "preserve-3d",
                perspective: "1000px",
              }}
            >
              {/* glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition bg-green-400/10 blur-2xl" />

              <div className="relative z-10 flex items-center gap-6">
                <motion.div
                  whileHover={{ scale: 1.08, rotate: 4 }}
                  className="w-32 h-32 rounded-3xl overflow-hidden border border-white/10 bg-black/40"
                >
                  <img src={item.img} className="w-full h-full object-cover" />
                </motion.div>

                <div>
                  <h3 className="text-2xl font-bold text-green-200">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-white/60">{item.desc}</p>

                  <button className="mt-5 px-6 py-3 rounded-full border border-green-400/30 text-sm uppercase tracking-widest hover:bg-green-400 hover:text-black transition">
                    Explore
                  </button>
                </div>
              </div>

              {/* shine */}
              <motion.div
                initial={{ x: "-120%" }}
                whileHover={{ x: "120%" }}
                transition={{ duration: 1 }}
                className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GrocerySection;
