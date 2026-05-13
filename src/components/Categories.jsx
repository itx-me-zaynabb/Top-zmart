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
    img: "images/bread.webp",
    glow: "from-orange-300/30",
    border: "hover:border-orange-300/40",
  },

  {
    title: "Pizza",
    subtitle: "Hot & Cinematic Flavors",
    img: "images/pizza.webp",
    glow: "from-red-500/30",
    border: "hover:border-red-400/40",
  },
];

const Categories = () => {
  return (
    <section className="relative py-32 bg-black overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[900px] bg-white/5 blur-[180px] rounded-full" />

      {/* Moving Lines */}
      <div className="absolute inset-0 opacity-[0.05]">
        <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] bg-[size:80px_80px]" />
      </div>

      {/* Heading */}
      <div className="relative z-10 text-center mb-20 px-6">
        <motion.h2
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-5xl md:text-7xl font-black uppercase leading-none"
        >
          Explore <br />
          Worlds
        </motion.h2>

        <p className="mt-6 text-white/60 max-w-2xl mx-auto text-lg">
          Enter immersive shopping environments crafted with cinematic motion,
          futuristic layers and premium interactive experiences.
        </p>
      </div>

      {/* Cards */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-3 gap-10">
        {categories.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 120 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1,
              delay: index * 0.2,
            }}
            viewport={{ once: true }}
            whileHover={{
              rotateX: -6,
              rotateY: 6,
              scale: 1.03,
              y: -15,
            }}
            className={`group relative h-150 rounded-[40px] overflow-hidden border border-white/10 ${item.border} duration-500 bg-white/[0.03] backdrop-blur-xl`}
            style={{
              transformStyle: "preserve-3d",
              perspective: "1000px",
            }}
          >
            {/* Glow */}
            <div
              className={`absolute inset-0 bg-linear-to-b ${item.glow} to-transparent opacity-0 group-hover:opacity-100 blur-3xl transition-all duration-700`}
            />

            {/* Animated Background */}
            <motion.div
              animate={{
                scale: [1, 1.1, 1],
                rotate: [0, 2, -2, 0],
              }}
              transition={{
                repeat: Infinity,
                duration: 10,
              }}
              className="absolute inset-0"
            >
              <img
                src={item.img}
                alt=""
                className="w-full h-full object-cover scale-110 opacity-80"
              />
            </motion.div>

            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

            {/* Floating Orb */}
            <motion.div
              animate={{
                y: [0, -25, 0],
                x: [0, 10, 0],
              }}
              transition={{
                repeat: Infinity,
                duration: 6,
              }}
              className="absolute top-10 right-10 w-28 h-28 rounded-full bg-white/10 blur-2xl"
            />

            {/* Small Rotating Ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                repeat: Infinity,
                duration: 12,
                ease: "linear",
              }}
              className="absolute top-8 left-8 w-24 h-24 border border-white/10 rounded-full"
            />

            {/* Content */}
            <div className="relative z-20 h-full flex flex-col justify-end p-10">
              {/* Number */}
              <span className="text-white/30 text-7xl font-black">
                0{index + 1}
              </span>

              <h3 className="mt-4 text-4xl font-bold uppercase">
                {item.title}
              </h3>

              <p className="mt-4 text-white/60 leading-relaxed">
                {item.subtitle}
              </p>

              {/* Explore Button */}
              <motion.button
                whileHover={{
                  scale: 1.05,
                }}
                whileTap={{
                  scale: 0.95,
                }}
                className="mt-8 w-fit px-8 py-4 rounded-full border border-white/20 bg-white/10 backdrop-blur-md text-sm uppercase tracking-widest hover:bg-white hover:text-black duration-500"
              >
                Explore
              </motion.button>
            </div>

            {/* Shine Effect */}
            <motion.div
              initial={{ x: "-120%" }}
              whileHover={{ x: "120%" }}
              transition={{
                duration: 1,
              }}
              className="absolute top-0 left-0 w-40 h-full bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12"
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Categories;
