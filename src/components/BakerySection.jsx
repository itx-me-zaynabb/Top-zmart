import { motion } from "framer-motion";

const items = [
  {
    title: "Artisan Bread",
    desc: "Freshly baked sourdough with warm buttery aroma.",
    img: "/images/breads.webp",
  },
  {
    title: "Sweet Pastries",
    desc: "Luxury handcrafted desserts with soft creamy texture.",
    img: "/images/sweet.webp",
  },
  {
    title: "Croissants",
    desc: "Golden layered croissants with cinematic crunch.",
    img: "/images/crossiant.webp",
  },
  {
    title: "Chocolate Donuts",
    desc: "Rich chocolate glaze with premium bakery finish.",
    img: "/images/donut.webp",
  },
  {
    title: "Cream Cakes",
    desc: "Soft layered cakes with silky frosting.",
    img: "/images/cake.webp",
  },
  {
    title: "Cinnamon Rolls",
    desc: "Warm spiral rolls with sweet glaze melt.",
    img: "/images/roll.webp",
  },
];

const floatingWords = [
  "Freshly Baked",
  "Golden Crust",
  "Soft Layers",
  "Sweet Aroma",
  "Luxury Taste",
  "Cinematic Bakery",
];

export default function BakerySection() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#120b08] text-white py-16 sm:py-24 md:py-32">
      {/* ================= BACKGROUND ================= */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,170,80,0.12),transparent_55%)]" />

      {/* GRID */}
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,1) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,1) 1px,transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* glow layers (responsive reduced blur on mobile) */}
      <div className="absolute -top-40 -left-40 w-64 sm:w-96 md:w-125 h-64 sm:h-96 md:h-125 bg-orange-400/20 blur-[120px] md:blur-[160px] rounded-full" />
      <div className="absolute -bottom-50 -right-25 w-64 sm:w-96 md:w-112 h-64 sm:h-96 md:h-112 bg-yellow-300/10 blur-[120px] md:blur-[160px] rounded-full" />

      {/* ================= PASTRY (RESPONSIVE FIX) ================= */}
      <motion.img
        src="/images/pastery.png"
        className="absolute top-10 left-4 sm:top-16 sm:left-6 w-28 sm:w-44 md:w-60 opacity-25 sm:opacity-35 pointer-events-none z-10"
        animate={{
          y: [0, -30, 0],
          rotate: [0, 10, -10, 0],
          scale: [1, 1.05, 1],
        }}
        transition={{ duration: 8, repeat: Infinity }}
      />

      <motion.img
        src="/images/pastery.png"
        className="absolute bottom-20 right-4 sm:bottom-32 sm:right-10 w-32 sm:w-52 md:w-64 opacity-30 pointer-events-none z-10"
        animate={{ y: [0, 25, 0], rotate: [0, -10, 10, 0] }}
        transition={{ duration: 9, repeat: Infinity }}
      />

      <motion.img
        src="/images/pastery.png"
        className="absolute top-1/2 left-4 sm:left-10 w-24 sm:w-36 md:w-44 opacity-20 pointer-events-none z-10"
        animate={{ y: [0, -25, 0], rotate: [0, 8, 0] }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      <motion.img
        src="/images/pastery.png"
        className="absolute top-10 right-4 sm:right-1/4 w-28 sm:w-44 md:w-52 opacity-25 pointer-events-none z-10"
        animate={{ y: [0, 20, 0], rotate: [0, -10, 10, 0] }}
        transition={{ duration: 11, repeat: Infinity }}
      />

      {/* floating particles */}
      <div className="absolute inset-0 opacity-[0.03] sm:opacity-[0.04] bg-[radial-gradient(circle,white_1px,transparent_1px)] bg-size-[45px_45px]" />

      {/* steam */}
      <motion.div
        animate={{ y: ["100%", "-100%"] }}
        transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
        className="absolute left-0 w-full h-40 bg-linear-to-t from-transparent via-white/5 to-transparent blur-2xl"
      />

      {/* side text (hidden on small screens for safety) */}
      <motion.div className="hidden md:block absolute left-10 top-1/3 text-white/5 text-7xl font-black -rotate-90 tracking-widest">
        BAKERY WORLD
      </motion.div>

      <motion.div className="hidden md:block absolute right-10 bottom-1/4 text-white/5 text-6xl font-black rotate-90 tracking-widest">
        FRESH DAILY
      </motion.div>

      {/* HEADER */}
      <div className="relative z-10 text-center px-4 sm:px-6">
        <span className="text-orange-200 tracking-[0.3em] sm:tracking-[0.4em] uppercase text-[10px] sm:text-xs">
          Luxury Bakery Universe
        </span>

        <h2 className="mt-4 sm:mt-6 text-4xl sm:text-6xl md:text-8xl font-black uppercase leading-[0.9]">
          Bakery <br /> Experience
        </h2>

        <p className="mt-4 sm:mt-6 max-w-2xl mx-auto text-white/60 text-sm sm:text-base">
          A cinematic bakery world with floating motion, warm lighting, and
          handcrafted premium visuals.
        </p>
      </div>

      {/* FLOATING WORDS */}
      <div className="relative mt-8 sm:mt-10 overflow-hidden">
        <motion.div
          animate={{ x: ["0%", "-100%"] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="flex gap-10 sm:gap-16 whitespace-nowrap text-orange-200/40 text-[10px] sm:text-sm uppercase tracking-[0.2em] sm:tracking-[0.4em]"
        >
          {[...floatingWords, ...floatingWords].map((w, i) => (
            <span key={i}>✦ {w}</span>
          ))}
        </motion.div>
      </div>

      {/* CARDS */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 mt-16 sm:mt-24 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-10">
        {items.map((item, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -10, scale: 1.03 }}
            className="rounded-[20px] sm:rounded-[30px] overflow-hidden border border-white/10 bg-white/3 backdrop-blur-xl"
          >
            <div className="h-48 sm:h-60 md:h-65 overflow-hidden">
              <motion.img
                src={item.img}
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.1 }}
              />
            </div>

            <div className="p-4 sm:p-6">
              <h3 className="text-lg sm:text-2xl font-bold">{item.title}</h3>
              <p className="mt-2 sm:mt-3 text-white/60 text-sm sm:text-base">
                {item.desc}
              </p>

              <button className="mt-4 sm:mt-6 px-5 sm:px-6 py-2 sm:py-3 rounded-full border border-orange-300/20 text-orange-200 text-[10px] sm:text-xs uppercase tracking-widest hover:bg-orange-200 hover:text-black transition">
                Explore
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* LAST ANIMATED TEXT (UNCHANGED) */}
      <div className="relative z-10 mt-20 sm:mt-28 overflow-hidden">
        <motion.div
          animate={{ x: ["0%", "-100%"] }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
          className="flex whitespace-nowrap gap-16 sm:gap-24 text-xl sm:text-4xl md:text-6xl font-black uppercase text-white/[0.05]"
        >
          {[...Array(6)].map((_, i) => (
            <span key={i}>✦ Freshly Baked ✦ Premium Taste ✦ Warm Aroma ✦</span>
          ))}
        </motion.div>
      </div>

      {/* TEXT */}
      <div className="relative z-10 text-center mt-16 sm:mt-20 px-4 sm:px-6">
        <h3 className="text-2xl sm:text-4xl md:text-6xl font-black uppercase">
          Taste The <span className="text-orange-300">Luxury</span>
        </h3>

        <motion.p className="mt-4 sm:mt-6 text-white/50 tracking-[0.2em] sm:tracking-[0.3em] uppercase text-xs sm:text-sm">
          cinematic bakery • handcrafted desserts • premium experience
        </motion.p>
      </div>

      {/* bottom fade */}
      <div className="absolute bottom-0 left-0 w-full h-40 bg-linear-to-t from-black to-transparent" />
    </section>
  );
}
