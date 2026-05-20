import { motion, useAnimationFrame } from "framer-motion";
import { useRef } from "react";

const reviews = [
  {
    name: "Sara Ahmed",
    role: "Regular Customer",
    text: "The grocery section is insane — fresh products, cinematic UI, and delivery in under 30 minutes!",
    rating: 5,
    emoji: "🥬",
  },
  {
    name: "Ali Raza",
    role: "Pizza Lover",
    text: "Cheese Volcano pizza hit different. Ordered 3 times this week and the app experience is next level.",
    rating: 5,
    emoji: "🍕",
  },
  {
    name: "Fatima K.",
    role: "Bakery Addict",
    text: "Artisan bread every morning — fresh, warm, and the UI makes me feel like I'm shopping in 2077.",
    rating: 5,
    emoji: "🥐",
  },
  {
    name: "Usman T.",
    role: "Tech Enthusiast",
    text: "Never seen a grocery app this polished. The animations alone are worth downloading it for.",
    rating: 5,
    emoji: "⚡",
  },
  {
    name: "Hina M.",
    role: "Home Chef",
    text: "Farm vegetables arrive so fresh. I've cancelled every other delivery app since finding TOP ZEE.",
    rating: 5,
    emoji: "🥗",
  },
  {
    name: "Bilal S.",
    role: "Food Blogger",
    text: "Reviewed 50+ food apps — this is the only one that genuinely feels premium. Chef's kiss.",
    rating: 5,
    emoji: "👨‍🍳",
  },
];

function ReviewCard({ review }) {
  return (
    <div className="w-[280px] sm:w-[300px] md:w-[320px] flex-shrink-0 mx-2 sm:mx-3">
      <motion.div
        whileHover={{ y: -6, scale: 1.02 }}
        transition={{ duration: 0.3 }}
        className="relative rounded-2xl sm:rounded-3xl p-5 sm:p-7 border border-white/10 bg-white/[0.04] backdrop-blur-xl overflow-hidden cursor-default h-full"
      >
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-green-400/40 to-transparent" />

        <div className="flex items-start gap-3 sm:gap-4 mb-4 sm:mb-5">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-gradient-to-br from-green-500/30 to-emerald-600/20 flex items-center justify-center text-xl sm:text-2xl border border-green-500/20 flex-shrink-0">
            {review.emoji}
          </div>

          <div>
            <div className="text-white font-bold text-sm sm:text-base">
              {review.name}
            </div>
            <div className="text-white/40 text-[10px] sm:text-xs tracking-widest uppercase">
              {review.role}
            </div>
          </div>

          <div className="ml-auto text-yellow-400 text-xs sm:text-sm tracking-widest whitespace-nowrap">
            {"★".repeat(review.rating)}
          </div>
        </div>

        <p className="text-white/60 text-xs sm:text-sm leading-relaxed">
          "{review.text}"
        </p>
      </motion.div>
    </div>
  );
}

export default function Testimonials() {
  const trackRef = useRef(null);
  const xRef = useRef(0);

  useAnimationFrame(() => {
    if (!trackRef.current) return;

    // smoother speed
    xRef.current -= window.innerWidth < 640 ? 0.3 : 0.5;

    const totalW =
      window.innerWidth < 640 ? 284 * reviews.length : 326 * reviews.length;

    if (Math.abs(xRef.current) >= totalW) xRef.current = 0;

    trackRef.current.style.transform = `translateX(${xRef.current}px)`;
  });

  return (
    <section className="relative py-16 sm:py-24 bg-[#050505] overflow-hidden">
      {/* Glow */}
      <div className="absolute -top-40 left-1/4 w-[250px] sm:w-[400px] md:w-[500px] h-[250px] sm:h-[400px] md:h-[500px] bg-green-500/8 blur-[100px] sm:blur-[140px] rounded-full pointer-events-none" />

      {/* Heading */}
      <div className="relative z-10 text-center mb-10 sm:mb-16 px-4 sm:px-6">
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-[10px] sm:text-xs uppercase tracking-[.3em] sm:tracking-[.4em] text-green-400/70"
        >
          Real Reviews
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-4 sm:mt-5 text-3xl sm:text-5xl md:text-7xl font-black uppercase leading-none"
        >
          What They <br />
          <span
            className="text-transparent"
            style={{ WebkitTextStroke: "1.5px rgba(255,255,255,0.3)" }}
          >
            Say
          </span>
        </motion.h2>
      </div>

      {/* Infinite marquee */}
      <div
        className="relative overflow-hidden px-2"
        style={{
          maskImage:
            "linear-gradient(90deg,transparent,black 8%,black 92%,transparent)",
        }}
      >
        <div ref={trackRef} className="flex" style={{ width: "max-content" }}>
          {[...reviews, ...reviews, ...reviews].map((r, i) => (
            <ReviewCard key={i} review={r} />
          ))}
        </div>
      </div>
    </section>
  );
}
