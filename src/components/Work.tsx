import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projects } from "../data";
import ProjectCard from "./ProjectCard";

const Work: React.FC = () => {
  const [showAll, setShowAll] = useState(false);
  const displayed = showAll ? projects : projects.slice(0, 3);

  return (
    <section id="work" className="py-28 relative overflow-hidden">
      {/* Blob */}
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-teal-100/40 blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-teal-50 text-sky-600 px-4 py-1.5 rounded-full text-sm font-medium mb-5"
          >
            Selected Work
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-4xl md:text-5xl font-semibold text-teal-950 leading-tight mb-4"
          >
            Projects I'm proud of
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-teal-900/55 max-w-xl mx-auto font-light text-lg"
          >
            A curated selection of my recent work — spanning product design, frontend
            engineering, and design systems.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {displayed.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </AnimatePresence>
        </div>

        {/* Show more / less */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <motion.button
            onClick={() => setShowAll(!showAll)}
            className="inline-flex items-center gap-2 px-6 py-3 glass border border-teal-200 rounded-2xl text-sm font-medium text-teal-900 hover:bg-teal-50 transition-all duration-300"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            {showAll ? "Show Less ↑" : `View All ${projects.length} Projects ↓`}
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Work;
