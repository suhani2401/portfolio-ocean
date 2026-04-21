import React from "react";
import { motion } from "framer-motion";
import { Project } from "../types";

interface ProjectCardProps {
  project: Project;
  index: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay: index * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="group"
    >
      <motion.div
        whileHover={{ y: -6 }}
        transition={{ duration: 0.3 }}
        className="glass rounded-3xl overflow-hidden shadow-card hover:shadow-pastel transition-shadow duration-300 h-full flex flex-col"
      >
        {/* Image / emoji area */}
        <div
          className={`relative h-48 bg-gradient-to-br ${project.color} flex items-center justify-center overflow-hidden`}
        >
          <motion.span
            className="text-6xl"
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 3 + index * 0.5, repeat: Infinity, ease: "easeInOut" }}
          >
            {project.image}
          </motion.span>

          {/* Subtle dots pattern */}
          <div className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: "radial-gradient(circle, #c4b2ff 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />

          {project.featured && (
            <div className="absolute top-3 right-3 bg-white/80 backdrop-blur-sm text-teal-500 text-xs font-semibold px-2.5 py-1 rounded-full">
              Featured
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-6 flex flex-col flex-1">
          <h3 className="font-display text-xl font-semibold text-teal-950 mb-2 group-hover:text-gradient transition-all duration-300">
            {project.title}
          </h3>
          <p className="text-teal-900/55 text-sm leading-relaxed mb-4 flex-1 font-light">
            {project.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mb-5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs bg-teal-50 text-sky-600 px-2.5 py-1 rounded-lg font-medium"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Link */}
          <motion.a
            href={project.link || "#"}
            className="flex items-center gap-1.5 text-sm font-medium text-teal-400 hover:text-teal-500 transition-colors group/link"
            whileHover={{ x: 3 }}
          >
            View Case Study
            <span className="group-hover/link:translate-x-1 transition-transform">→</span>
          </motion.a>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ProjectCard;
