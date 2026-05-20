// Highlights.jsx
import { motion } from "framer-motion";

import DealsStrip from "../components/DealsStrip";
import Stats from "../components/Stats";
import Testimonials from "../components/Testimonials";
import AppPromo from "../components/AppPromo";

const sectionVariants = {
  hidden: { opacity: 0, y: 80 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function Highlights() {
  return (
    <div className="bg-black text-white min-h-screen overflow-hidden pt-28">
      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center px-6 mb-20"
      >
        <h1 className="text-4xl md:text-6xl font-black tracking-wide">
          TOP <span className="text-green-400">HIGHLIGHTS</span>
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-4 text-white/60 text-sm md:text-base max-w-2xl mx-auto"
        >
          Explore our best deals, customer reviews, growth stats and app
          promotions — all in one premium experience.
        </motion.p>
      </motion.div>

      {/* Deals Section */}
      <motion.section
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="mb-24"
      >
        <DealsStrip />
      </motion.section>

      {/* Stats Section */}
      <motion.section
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="mb-24"
      >
        <Stats />
      </motion.section>

      {/* Reviews Section */}
      <motion.section
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="mb-24"
      >
        <Testimonials />
      </motion.section>

      {/* App Promo Section */}
      <motion.section
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="pb-24"
      >
        <AppPromo />
      </motion.section>
    </div>
  );
}
