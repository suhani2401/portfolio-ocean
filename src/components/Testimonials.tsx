import React from "react";
import { motion } from "framer-motion";
import { testimonials } from "../data";

const Testimonials: React.FC = () => {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-y-0 left-0 right-0 bg-gradient-to-br from-teal-50/60 to-blush-50/40 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative">
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-white/80 text-teal-900/50 px-4 py-1.5 rounded-full text-sm font-medium mb-5 shadow-soft"
          >
            Kind Words
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-4xl md:text-5xl font-semibold text-teal-950"
          >
            What colleagues say
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.12, duration: 0.6 }}
              whileHover={{ y: -5 }}
              className="glass rounded-3xl p-6 shadow-card hover:shadow-pastel transition-shadow duration-300 flex flex-col"
            >
              {/* Quote mark */}
              <div className="font-display text-5xl leading-none text-gradient-soft mb-4 select-none">
                "
              </div>

              <p className="text-teal-900/60 leading-relaxed text-sm flex-1 font-light italic">
                {t.text}
              </p>

              <div className="flex items-center gap-3 mt-6 pt-5 border-t border-teal-100">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-100 to-sky-100 flex items-center justify-center text-sm font-semibold text-teal-700 flex-shrink-0">
                  {t.avatar}
                </div>
                <div>
                  <div className="font-semibold text-sm text-teal-950">{t.name}</div>
                  <div className="text-xs text-teal-900/45">
                    {t.role}, {t.company}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
