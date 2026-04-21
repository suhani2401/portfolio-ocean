import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { experiences } from "../data";

const Experience: React.FC = () => {
  const [activeId, setActiveId] = useState<number>(experiences[0].id);
  const active = experiences.find((e) => e.id === activeId)!;

  return (
    <section id="experience" className="py-28 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 rounded-full bg-sky-100/30 blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-sky-50 text-sky-600/60 px-4 py-1.5 rounded-full text-sm font-medium mb-5"
          >
            Career Journey
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-4xl md:text-5xl font-semibold text-teal-950 mb-4"
          >
            Where I've worked
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-teal-900/55 font-light text-lg max-w-lg mx-auto"
          >
            Six years of building, shipping, and growing at companies I love.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 items-start">
          {/* Company tabs */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 flex flex-row lg:flex-col gap-3"
          >
            {experiences.map((exp) => (
              <motion.button
                key={exp.id}
                onClick={() => setActiveId(exp.id)}
                className={`flex items-center gap-3 p-4 rounded-2xl text-left transition-all duration-300 flex-1 lg:flex-none ${
                  activeId === exp.id
                    ? "glass shadow-card bg-white/80"
                    : "hover:bg-white/40"
                }`}
                whileHover={{ x: activeId === exp.id ? 0 : 4 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="text-2xl flex-shrink-0">{exp.logo}</span>
                <div className="hidden sm:block">
                  <div className={`font-semibold text-sm ${activeId === exp.id ? "text-teal-950" : "text-teal-900/60"}`}>
                    {exp.company}
                  </div>
                  <div className="text-xs text-teal-900/40 mt-0.5">{exp.period}</div>
                </div>
                {activeId === exp.id && (
                  <motion.div
                    layoutId="activeExp"
                    className="hidden lg:block ml-auto w-1.5 h-6 bg-gradient-to-b from-teal-300 to-sky-200 rounded-full"
                  />
                )}
              </motion.button>
            ))}
          </motion.div>

          {/* Content */}
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeId}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="glass rounded-3xl p-8 shadow-card"
              >
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-teal-950 mb-1">
                      {active.role}
                    </h3>
                    <div className="flex items-center gap-3">
                      <span className="text-teal-400 font-medium">{active.company}</span>
                      <span className="text-teal-900/30">·</span>
                      <span className="text-sm text-teal-900/50 font-mono">{active.period}</span>
                    </div>
                  </div>
                  <span className="text-3xl">{active.logo}</span>
                </div>

                <p className="text-teal-900/60 leading-relaxed mb-6 font-light">
                  {active.description}
                </p>

                <div>
                  <div className="text-xs uppercase tracking-widest text-teal-900/40 font-medium mb-4">
                    Key Highlights
                  </div>
                  <ul className="space-y-3">
                    {active.highlights.map((h, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-start gap-3 text-sm text-teal-900/65 leading-relaxed"
                      >
                        <span className="mt-1 w-4 h-4 rounded-full bg-gradient-to-br from-teal-100 to-sky-100 flex-shrink-0 flex items-center justify-center">
                          <span className="w-1.5 h-1.5 rounded-full bg-teal-400" />
                        </span>
                        {h}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
