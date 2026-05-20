import { motion } from "framer-motion";

const features = [
  { icon: "⚡", text: "30 min delivery" },
  { icon: "🔒", text: "Secure payments" },
  { icon: "📍", text: "Live tracking" },
  { icon: "🎁", text: "Exclusive deals" },
];

export default function AppPromo() {
  return (
    <section className="relative py-28 bg-black overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 via-black to-black" />
      <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-green-400/10 blur-[180px] rounded-full pointer-events-none" />

      {/* Grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,1) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,1) 1px,transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
        >
          <span className="text-xs uppercase tracking-[.4em] text-green-400/70">
            Download Now
          </span>
          <h2 className="mt-5 text-5xl md:text-7xl font-black uppercase leading-[0.9] mb-8">
            Shop
            <br />
            <span
              className="text-transparent"
              style={{ WebkitTextStroke: "1.5px rgba(255,255,255,0.3)" }}
            >
              Smarter.
            </span>
          </h2>
          <p className="text-white/55 text-lg leading-relaxed mb-10 max-w-md">
            Get the TOP ZEE app and experience cinematic grocery, bakery, and
            pizza shopping — anytime, anywhere.
          </p>

          <div className="grid grid-cols-2 gap-4 mb-10">
            {features.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-3 px-4 py-3 rounded-xl border border-white/10 bg-white/[0.04]"
              >
                <span className="text-xl">{f.icon}</span>
                <span className="text-white/70 text-sm">{f.text}</span>
              </motion.div>
            ))}
          </div>

          <div className="flex flex-wrap gap-4">
            {[
              { label: "App Store", sub: "iPhone & iPad", icon: "🍎" },
              { label: "Google Play", sub: "Android", icon: "▶" },
            ].map((btn, i) => (
              <motion.button
                key={i}
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 0 30px rgba(74,222,128,0.3)",
                }}
                whileTap={{ scale: 0.96 }}
                className="flex items-center gap-3 px-6 py-4 rounded-2xl border border-white/15 bg-white/[0.06] backdrop-blur-xl hover:border-green-400/30 transition-all"
              >
                <span className="text-2xl">{btn.icon}</span>
                <div className="text-left">
                  <div className="text-[10px] text-white/40 uppercase tracking-widest">
                    Get on
                  </div>
                  <div className="text-white font-bold text-sm">
                    {btn.label}
                  </div>
                  <div className="text-white/40 text-[10px]">{btn.sub}</div>
                </div>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Right — phone mockup */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="flex justify-center relative"
        >
          <motion.div
            animate={{ y: [0, -16, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="relative"
          >
            {/* Phone frame */}
            <div className="w-[240px] h-[480px] rounded-[40px] border-2 border-white/20 bg-gradient-to-b from-white/10 to-white/5 backdrop-blur-xl relative overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.8),0_0_60px_rgba(74,222,128,0.15)]">
              {/* Screen content */}
              <div className="absolute inset-2 rounded-[34px] bg-black overflow-hidden">
                <div className="h-full flex flex-col">
                  {/* Status bar */}
                  <div className="flex items-center justify-between px-5 pt-4 pb-2">
                    <span className="text-white/50 text-[10px] font-mono">
                      9:41
                    </span>
                    <div className="w-20 h-5 rounded-full bg-black border border-white/10" />
                    <div className="flex gap-1">
                      {[...Array(4)].map((_, i) => (
                        <div
                          key={i}
                          className={`w-1 rounded-sm bg-white/${i < 3 ? "60" : "20"}`}
                          style={{ height: 6 + i * 2 }}
                        />
                      ))}
                    </div>
                  </div>

                  {/* App screen */}
                  <div className="flex-1 p-4">
                    <div className="text-white font-black text-lg mb-4">
                      TOP <span className="text-green-400">ZEE</span>
                    </div>

                    {/* Search bar */}
                    <div className="flex items-center gap-2 bg-white/8 rounded-2xl px-3 py-2.5 mb-5 border border-white/10">
                      <span className="text-white/30 text-sm">🔍</span>
                      <span className="text-white/30 text-xs">
                        Search groceries...
                      </span>
                    </div>

                    {/* Mini cards */}
                    {[
                      { e: "🥦", n: "Broccoli", p: "Rs 89" },
                      { e: "🍕", n: "Pizza", p: "Rs 599" },
                      { e: "🥐", n: "Croissant", p: "Rs 149" },
                    ].map((item, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-3 mb-3 p-2.5 bg-white/5 rounded-xl border border-white/8"
                      >
                        <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-lg">
                          {item.e}
                        </div>
                        <div className="flex-1">
                          <div className="text-white text-xs font-medium">
                            {item.n}
                          </div>
                          <div className="text-green-400 text-xs">{item.p}</div>
                        </div>
                        <div className="w-6 h-6 rounded-full bg-green-400 flex items-center justify-center text-black text-xs font-black">
                          +
                        </div>
                      </div>
                    ))}

                    {/* Bottom nav */}
                    <div className="absolute bottom-4 left-4 right-4 flex justify-around py-3 bg-white/5 rounded-2xl border border-white/10">
                      {["🏠", "🔍", "🛒", "👤"].map((icon, i) => (
                        <span
                          key={i}
                          className={`text-lg ${i === 0 ? "opacity-100" : "opacity-30"}`}
                        >
                          {icon}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating badges */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -left-16 top-1/4 bg-black/80 border border-green-400/30 rounded-2xl px-4 py-3 backdrop-blur-xl"
            >
              <div className="text-green-400 font-black text-lg">4.9★</div>
              <div className="text-white/40 text-[10px] tracking-widest">
                RATING
              </div>
            </motion.div>
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, delay: 1 }}
              className="absolute -right-14 bottom-1/3 bg-black/80 border border-white/15 rounded-2xl px-4 py-3 backdrop-blur-xl"
            >
              <div className="text-white font-black text-lg">50k+</div>
              <div className="text-white/40 text-[10px] tracking-widest">
                USERS
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
