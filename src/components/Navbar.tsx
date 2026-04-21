import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { navItems, personalInfo } from "../data";
import { useScrollSpy } from "../hooks/useScrollSpy";

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const sectionIds = navItems.map((n) => n.href.replace("#", ""));
  const activeId = useScrollSpy(sectionIds);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "py-3" : "py-5"
        }`}
      >
        <div className="max-w-6xl mx-auto px-6">
          <div
            className={`flex items-center justify-between transition-all duration-500 rounded-2xl px-5 py-3 ${
              scrolled
                ? "glass shadow-soft"
                : "bg-transparent"
            }`}
          >
            {/* Logo */}
            <motion.a
              href="#home"
              onClick={(e) => { e.preventDefault(); handleNav("#home"); }}
              className="font-display text-xl font-semibold text-gradient cursor-pointer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              {personalInfo.name.split(" ")[0]}
              <span className="text-sky-400">.</span>
            </motion.a>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1">
              {navItems.map((item) => {
                const isActive = activeId === item.href.replace("#", "");
                return (
                  <motion.button
                    key={item.href}
                    onClick={() => handleNav(item.href)}
                    className={`relative px-4 py-2 rounded-xl text-sm font-medium transition-colors duration-200 ${
                      isActive
                        ? "text-teal-500"
                        : "text-teal-900/60 hover:text-teal-900"
                    }`}
                    whileHover={{ y: -1 }}
                    whileTap={{ y: 0 }}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeNav"
                        className="absolute inset-0 bg-teal-100 rounded-xl"
                        transition={{ type: "spring", bounce: 0.25, duration: 0.4 }}
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </motion.button>
                );
              })}
            </nav>

            {/* CTA */}
            <div className="hidden md:flex items-center gap-3">
              {personalInfo.available && (
                <span className="flex items-center gap-1.5 text-xs font-medium text-teal-600 bg-teal-50 px-3 py-1.5 rounded-full">
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                  Available
                </span>
              )}
              <motion.button
                onClick={() => handleNav("#contact")}
                className="px-4 py-2 bg-gradient-to-r from-teal-300 to-sky-200 text-white text-sm font-medium rounded-xl shadow-soft hover:shadow-pastel transition-shadow duration-300"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                Let's Talk
              </motion.button>
            </div>

            {/* Mobile Hamburger */}
            <motion.button
              className="md:hidden w-9 h-9 flex flex-col justify-center items-center gap-1.5"
              onClick={() => setMenuOpen(!menuOpen)}
              whileTap={{ scale: 0.9 }}
              aria-label="Toggle menu"
            >
              <motion.span
                animate={{ rotate: menuOpen ? 45 : 0, y: menuOpen ? 8 : 0 }}
                className="w-5 h-0.5 bg-teal-800 block rounded-full origin-center transition-all"
              />
              <motion.span
                animate={{ opacity: menuOpen ? 0 : 1 }}
                className="w-5 h-0.5 bg-teal-800 block rounded-full"
              />
              <motion.span
                animate={{ rotate: menuOpen ? -45 : 0, y: menuOpen ? -8 : 0 }}
                className="w-5 h-0.5 bg-teal-800 block rounded-full origin-center"
              />
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-4 top-20 z-40 glass rounded-2xl shadow-pastel p-6 md:hidden"
          >
            <nav className="flex flex-col gap-2">
              {navItems.map((item, i) => (
                <motion.button
                  key={item.href}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                  onClick={() => handleNav(item.href)}
                  className={`text-left px-4 py-3 rounded-xl font-medium text-sm transition-colors ${
                    activeId === item.href.replace("#", "")
                      ? "bg-teal-100 text-teal-500"
                      : "text-teal-900/70 hover:bg-teal-50"
                  }`}
                >
                  {item.label}
                </motion.button>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
