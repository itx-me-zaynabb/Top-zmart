/* eslint-disable react-hooks/purity */
import { motion } from "framer-motion";

const pizzas = [
  {
    title: "Cheese Volcano",
    desc: "Molten cheese explosion with cinematic flavor layers.",
    img: "images/cheese.webp",
    color: "from-yellow-400/30 to-orange-500/10",
  },
  {
    title: "Inferno Slice",
    desc: "Smoky spicy pizza with fire-loaded toppings.",
    img: "images/inferno.webp",
    color: "from-red-500/30 to-orange-500/10",
  },
  {
    title: "Garden Supreme",
    desc: "Fresh vegetables with rich premium crust texture.",
    img: "images/garden.webp",
    color: "from-green-400/30 to-emerald-500/10",
  },
  {
    title: "Black Fire Pizza",
    desc: "Luxury dark crust pizza with glowing spicy edges.",
    img: "images/fire.webp",
    color: "from-orange-400/20 to-red-500/10",
  },
];

const floatingPizzas = [
  { top: "10%", left: "5%", size: "w-20 sm:w-28 md:w-32", delay: 0 },
  { top: "18%", right: "8%", size: "w-24 sm:w-36 md:w-40", delay: 1 },
  { bottom: "12%", left: "10%", size: "w-20 sm:w-24 md:w-28", delay: 2 },
  { bottom: "18%", right: "12%", size: "w-24 sm:w-32 md:w-36", delay: 3 },
];

const PizzaSection = () => {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#050304] py-20 sm:py-24 md:py-32 text-white">
      {/* ================= BACKGROUND ================= */}
      <div className="absolute top-[-200px] left-[-150px] w-[400px] sm:w-[600px] md:w-[700px] h-[400px] sm:h-[600px] md:h-[700px] bg-red-500/20 blur-[160px] rounded-full" />

      <div className="absolute bottom-[-200px] right-[-150px] w-[400px] sm:w-[600px] md:w-[700px] h-[400px] sm:h-[600px] md:h-[700px] bg-orange-500/20 blur-[160px] rounded-full" />

      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[400px] md:w-[500px] h-[300px] sm:h-[400px] md:h-[500px] bg-yellow-400/10 blur-[120px] rounded-full" />

      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,1) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,1) 1px,transparent 1px)",
          backgroundSize: "70px 70px",
        }}
      />

      {/* ================= FLOATING PIZZAS ================= */}
      {floatingPizzas.map((item, i) => (
        <motion.img
          key={i}
          src="/images/floating pizza.webp"
          className={`absolute ${item.size} opacity-[0.10] pointer-events-none`}
          style={item}
          animate={{ y: [0, -20, 0], rotate: [0, 6, -6, 0] }}
          transition={{ duration: 7, repeat: Infinity, delay: item.delay }}
        />
      ))}

      {/* ================= MARQUEE ================= */}
      <div className="relative z-20 mt-0 sm:mt-[-20px] mb-10 sm:mb-16 overflow-hidden border-y border-orange-500/10 bg-white/[0.03] backdrop-blur-xl py-3 sm:py-5">
        <motion.div
          animate={{ x: ["0%", "-100%"] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="flex gap-10 sm:gap-16 whitespace-nowrap text-xs sm:text-sm uppercase tracking-[0.2em] sm:tracking-[0.4em] text-orange-200/70 font-semibold"
        >
          {[...Array(2)].map((_, idx) => (
            <div key={idx} className="flex gap-10 sm:gap-20 pr-10 sm:pr-20">
              <span>🔥 CHEESE BURST EXPERIENCE</span>
              <span>🍕 FRESHLY BAKED</span>
              <span>🌶 SPICY FLAVORS</span>
              <span>🧀 CINEMATIC PIZZA MOTION</span>
              <span>🚀 NEXT LEVEL TASTE</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* ================= HEADING ================= */}
      <div className="relative z-20 text-center px-4 sm:px-6">
        <motion.span className="uppercase tracking-[6px] sm:tracking-[10px] text-orange-300 text-xs sm:text-sm">
          Fire Loaded Experience
        </motion.span>

        <motion.h2
          className="mt-4 sm:mt-6 uppercase font-black leading-[0.9]"
          style={{ fontSize: "clamp(3rem,8vw,8rem)" }}
        >
          Pizza <br /> Universe
        </motion.h2>

        <motion.p className="mt-6 sm:mt-8 max-w-2xl mx-auto text-white/70 text-base sm:text-lg leading-relaxed">
          Experience explosive pizza visuals with floating cinematic motion,
          glowing fire atmosphere, molten cheese vibes, and futuristic luxury
          interaction design.
        </motion.p>
      </div>

      {/* ================= CARDS ================= */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 mt-16 sm:mt-24 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 sm:gap-8">
        {pizzas.map((item, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -10, scale: 1.02 }}
            className="relative overflow-hidden rounded-[25px] sm:rounded-[35px] border border-white/10 bg-white/[0.04] backdrop-blur-2xl"
          >
            <div
              className={`absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-b ${item.color} blur-3xl`}
            />

            <div className="relative h-[220px] sm:h-[280px] md:h-[320px] overflow-hidden">
              <motion.img
                src={item.img}
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.1 }}
              />
            </div>

            <div className="p-5 sm:p-7">
              <h3 className="text-xl sm:text-2xl md:text-3xl font-black">
                {item.title}
              </h3>
              <p className="mt-3 text-white/65 text-sm sm:text-base">
                {item.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* ================= NOTE ================= */}
      <div className="relative z-20 mt-20 sm:mt-28 flex justify-center px-4 sm:px-6">
        <div className="max-w-3xl w-full rounded-3xl border border-orange-400/15 bg-white/[0.04] p-6 sm:p-10">
          <h3 className="text-xl sm:text-2xl md:text-4xl font-black">
            Crafted For Pizza Lovers
          </h3>
          <p className="mt-4 sm:mt-6 text-white/65 text-sm sm:text-lg">
            Every slice is designed with cinematic visuals, molten cheese
            motion, luxury fire atmosphere, and futuristic interaction vibes.
          </p>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-black to-transparent" />
    </section>
  );
};

export default PizzaSection;
