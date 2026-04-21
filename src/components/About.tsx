import React from "react";
import { motion } from "framer-motion";
import { useIntersectionObserver } from "../hooks/useScrollSpy";

const About: React.FC = () => {
  const [ref, visible] = useIntersectionObserver();

  const interests = [
    { icon: "🎨", label: "UI/UX Design" },
    { icon: "🌿", label: "Mindful Tech" },
    { icon: "📚", label: "Design Systems" },
    { icon: "✈️", label: "Travel & Culture" },
    { icon: "🎵", label: "Music & Sound" },
    { icon: "🌸", label: "Aesthetic Spaces" },
  ];

  return (
    <section id="about" className="py-28 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-sky-100/40 blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        <div ref={ref} className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — visual */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={visible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="relative w-full aspect-square max-w-sm mx-auto lg:mx-0">
              {/* Main card */}
              <div className="w-full h-full rounded-[48px] bg-gradient-to-br from-cyan-50 to-teal-100 shadow-pastel flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="text-8xl mb-4 animate-float">🌷</div>
                  <div className="font-display text-xl font-medium text-teal-900/70">
                    Design × Code
                  </div>
                </div>
              </div>
              {/* Accent squares */}
              <div className="absolute -top-4 -left-4 w-16 h-16 bg-sky-100 rounded-2xl -rotate-12 opacity-60" />
              <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-teal-100 rounded-3xl rotate-12 opacity-50" />
            </div>
          </motion.div>

          {/* Right — text */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="inline-flex items-center gap-2 bg-teal-50 text-teal-500 px-4 py-1.5 rounded-full text-sm font-medium mb-6"
            >
              About Me
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="font-display text-4xl md:text-5xl font-semibold text-teal-950 leading-[1.15] mb-6"
            >
              A designer who
              <br />
              <span className="italic text-gradient-soft">codes with heart</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-teal-900/60 leading-relaxed mb-5 font-light text-lg"
            >
              I'm Aria — a frontend engineer and UI designer based in San Francisco.
              With 6+ years building consumer products, I bring both the technical
              depth and design sensibility to create experiences people actually love.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-teal-900/60 leading-relaxed mb-8 font-light"
            >
              When I'm not designing in Figma or writing TypeScript, I'm exploring
              coffeeshops, tending to my collection of houseplants, or losing myself
              in a good audiobook.
            </motion.p>

            {/* Interests */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              <div className="text-sm font-medium text-teal-900/50 mb-3 uppercase tracking-wider">
                Interests
              </div>
              <div className="flex flex-wrap gap-2">
                {interests.map((item, i) => (
                  <motion.span
                    key={item.label}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={visible ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.5 + i * 0.06 }}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="flex items-center gap-1.5 px-3 py-1.5 glass rounded-xl text-sm text-teal-900/70 cursor-default"
                  >
                    <span>{item.icon}</span>
                    {item.label}
                  </motion.span>
                ))}
              </div>
            </motion.div>

            {/* Download CV */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="mt-8"
            >
              <motion.a
                href="#"
                className="inline-flex items-center gap-2 text-sm font-medium text-sky-600 hover:text-sky-700 transition-colors group"
                whileHover={{ x: 4 }}
              >
                <span className="w-8 h-8 bg-sky-100 rounded-xl flex items-center justify-center group-hover:bg-teal-200 transition-colors">
                  📄
                </span>
                Download my Résumé
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </motion.a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
