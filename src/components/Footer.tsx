import React from "react";
import { motion } from "framer-motion";
import { personalInfo } from "../data";

const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="py-12 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-teal-50/50 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <motion.button
            onClick={() => scrollTo("#home")}
            className="font-display text-xl font-semibold text-gradient"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            {personalInfo.name.split(" ")[0]}
            <span className="text-sky-400">.</span>
          </motion.button>

          {/* Nav links */}
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-teal-900/50">
            {["#home", "#about", "#work", "#skills", "#experience", "#contact"].map((href) => (
              <button
                key={href}
                onClick={() => scrollTo(href)}
                className="hover:text-teal-900 transition-colors capitalize"
              >
                {href.replace("#", "")}
              </button>
            ))}
          </div>

          {/* Copyright */}
          <p className="text-xs text-teal-900/35">
            © {year} {personalInfo.name}. Made with 🌸
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
