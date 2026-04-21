import React, { useState } from "react";
import { motion } from "framer-motion";
import { skills } from "../data";
import { useIntersectionObserver } from "../hooks/useScrollSpy";

type Category = "all" | "frontend" | "backend" | "design" | "tools";

const categoryLabels: Record<Category, string> = {
  all: "All Skills",
  frontend: "Frontend",
  backend: "Backend",
  design: "Design",
  tools: "Tools",
};

const categoryColors: Record<string, string> = {
  frontend: "from-teal-100 to-blush-300",
  backend: "from-teal-100 to-teal-200",
  design: "from-sky-100 to-sky-200",
  tools: "from-teal-100 to-teal-200",
};

const Skills: React.FC = () => {
  const [active, setActive] = useState<Category>("all");
  const [ref, visible] = useIntersectionObserver();

  const filtered =
    active === "all" ? skills : skills.filter((s) => s.category === active);

  return (
    <section id="skills" className="py-28 relative overflow-hidden">
      <div className="absolute top-20 right-0 w-72 h-72 rounded-full bg-cream-200/50 blur-[80px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-cream-200 text-teal-700/60 px-4 py-1.5 rounded-full text-sm font-medium mb-5"
          >
            Expertise
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-4xl md:text-5xl font-semibold text-teal-950 mb-4"
          >
            My toolkit
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-teal-900/55 font-light text-lg"
          >
            Technologies and tools I use to bring ideas to life.
          </motion.p>
        </div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {(Object.keys(categoryLabels) as Category[]).map((cat) => (
            <motion.button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                active === cat
                  ? "bg-gradient-to-r from-teal-300 to-sky-200 text-white shadow-soft"
                  : "glass text-teal-900/60 hover:text-teal-900"
              }`}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              {categoryLabels[cat]}
            </motion.button>
          ))}
        </motion.div>

        {/* Skill bars */}
        <div ref={ref} className="grid md:grid-cols-2 gap-x-12 gap-y-5 max-w-4xl mx-auto">
          {filtered.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, x: -20 }}
              animate={visible ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: i * 0.07, duration: 0.5 }}
              className="group"
            >
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-teal-900">{skill.name}</span>
                <span className="text-xs font-mono text-teal-900/40">{skill.level}%</span>
              </div>
              <div className="h-2 bg-teal-50 rounded-full overflow-hidden">
                <motion.div
                  className={`h-full rounded-full bg-gradient-to-r ${categoryColors[skill.category]}`}
                  initial={{ width: 0 }}
                  animate={visible ? { width: `${skill.level}%` } : { width: 0 }}
                  transition={{ delay: 0.2 + i * 0.07, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Soft skill pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-14 text-center"
        >
          <div className="text-sm text-teal-900/40 uppercase tracking-widest mb-5 font-medium">
            Also fluent in
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            {[
              "Accessibility (a11y)",
              "Design Tokens",
              "Performance Optimization",
              "Agile / Scrum",
              "Technical Writing",
              "Mentorship",
              "Cross-functional Collaboration",
            ].map((skill) => (
              <motion.span
                key={skill}
                whileHover={{ scale: 1.05, y: -2 }}
                className="px-3 py-1.5 glass rounded-xl text-xs text-teal-900/60 font-medium cursor-default"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
