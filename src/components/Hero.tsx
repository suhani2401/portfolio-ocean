import React from "react";
import { motion } from "framer-motion";
import { personalInfo } from "../data";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.7, ease: "easeOut" as const },
  }),
};

const Hero: React.FC = () => {
  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-16"
    >
      {/* Ambient blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-sky-100/30 blur-[80px] animate-blob" />
        <div className="absolute bottom-[5%] left-[-8%] w-[450px] h-[450px] rounded-full bg-teal-100/30 blur-[80px] animate-blob animation-delay-2000" />
        <div className="absolute top-[30%] left-[30%] w-[300px] h-[300px] rounded-full bg-teal-100/30 blur-[60px] animate-blob animation-delay-4000" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <div>
            <motion.div
              custom={0}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm font-medium text-sky-600 mb-8"
            >
              <span className="text-base">👋</span>
              Hello, I'm Aria — welcome to my corner
            </motion.div>

            <motion.h1
              custom={1}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="font-display text-5xl md:text-6xl lg:text-7xl font-semibold leading-[1.1] text-teal-950 mb-6"
            >
              Crafting{" "}
              <span className="italic text-gradient-soft">beautiful</span>
              <br />
              digital{" "}
              <span className="relative inline-block">
                experiences
                <motion.svg
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 1.2, duration: 1, ease: "easeInOut" }}
                  className="absolute -bottom-2 left-0 w-full"
                  viewBox="0 0 300 12"
                  fill="none"
                >
                  <motion.path
                    d="M2 8 C60 2, 120 11, 180 6 S260 2, 298 7"
                    stroke="url(#underline-grad)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    fill="none"
                  />
                  <defs>
                    <linearGradient id="underline-grad" x1="0" y1="0" x2="300" y2="0">
                      <stop offset="0%" stopColor="#5eead4" />
                      <stop offset="100%" stopColor="#7dd3fc" />
                    </linearGradient>
                  </defs>
                </motion.svg>
              </span>
            </motion.h1>

            <motion.p
              custom={2}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="text-lg text-teal-900/60 leading-relaxed max-w-lg mb-10 font-light"
            >
              {personalInfo.tagline}
            </motion.p>

            <motion.div
              custom={3}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="flex flex-wrap gap-4 mb-12"
            >
              <motion.button
                onClick={() => scrollTo("#work")}
                className="group flex items-center gap-2 px-6 py-3.5 bg-gradient-to-r from-teal-300 to-sky-200 text-white font-medium rounded-2xl shadow-pastel hover:shadow-glow transition-all duration-300"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                View My Work
                <motion.span
                  className="group-hover:translate-x-1 transition-transform duration-200"
                >
                  →
                </motion.span>
              </motion.button>
              <motion.button
                onClick={() => scrollTo("#contact")}
                className="px-6 py-3.5 glass border border-teal-200 font-medium rounded-2xl text-teal-900 hover:bg-teal-50 transition-all duration-300"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                Say Hello ✉️
              </motion.button>
            </motion.div>

            {/* Stats */}
            <motion.div
              custom={4}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="flex gap-8"
            >
              {[
                { value: "6+", label: "Years Experience" },
                { value: "40+", label: "Projects Shipped" },
                { value: "15+", label: "Happy Clients" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="font-display text-2xl font-semibold text-gradient">{stat.value}</div>
                  <div className="text-xs text-teal-900/50 mt-0.5">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — Avatar & floating cards */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative">
              {/* Main avatar card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="relative w-72 h-72 md:w-80 md:h-80"
              >
                <div className="w-full h-full rounded-[40px] bg-gradient-to-br from-teal-100 via-teal-50 to-cyan-50 shadow-pastel flex items-center justify-center overflow-hidden">
                  <div className="text-9xl animate-float">🌸</div>
                </div>
                {/* Ring decoration */}
                <div className="absolute inset-[-12px] rounded-[52px] border-2 border-dashed border-teal-200/50" />
              </motion.div>

              {/* Floating tag 1 */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.9, duration: 0.6 }}
                className="absolute -top-4 -right-8 glass px-4 py-2.5 rounded-2xl shadow-card animate-float"
              >
                <div className="text-xs font-medium text-teal-900/60">Currently</div>
                <div className="text-sm font-semibold text-teal-900">Pastel Studio ✨</div>
              </motion.div>

              {/* Floating tag 2 */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.1, duration: 0.6 }}
                className="absolute -bottom-4 -left-8 glass px-4 py-2.5 rounded-2xl shadow-card animate-float-slow"
              >
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                  <span className="text-sm font-medium text-teal-900">Open to work</span>
                </div>
              </motion.div>

              {/* Floating tag 3 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.3, duration: 0.6 }}
                className="absolute -bottom-2 -right-6 glass px-3 py-2 rounded-2xl shadow-card animate-float"
                style={{ animationDelay: "3s" }}
              >
                <div className="text-lg">🏆</div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-teal-900/40 font-medium tracking-wider uppercase">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-5 h-8 border-2 border-sky-200/50 rounded-full flex justify-center pt-1.5"
        >
          <div className="w-1 h-1.5 bg-sky-200 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
