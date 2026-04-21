import React, { useState } from "react";
import { motion } from "framer-motion";
import { personalInfo } from "../data";

interface FormState {
  name: string;
  email: string;
  message: string;
}

const Contact: React.FC = () => {
  const [form, setForm] = useState<FormState>({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.MouseEvent) => {
    e.preventDefault();
    if (form.name && form.email && form.message) {
      setSubmitted(true);
    }
  };

  const inputClass = (field: string) =>
    `w-full bg-white/60 border rounded-2xl px-4 py-3.5 text-sm text-teal-900 placeholder:text-teal-900/30 outline-none transition-all duration-200 font-light ${
      focused === field
        ? "border-sky-200 shadow-soft bg-white/80"
        : "border-teal-100 hover:border-teal-200"
    }`;

  return (
    <section id="contact" className="py-28 relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-teal-100/40 blur-[100px] pointer-events-none" />
      <div className="absolute top-20 left-0 w-64 h-64 rounded-full bg-sky-100/30 blur-[80px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 bg-teal-50 text-teal-500 px-4 py-1.5 rounded-full text-sm font-medium mb-6"
            >
              Get In Touch
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-display text-4xl md:text-5xl font-semibold text-teal-950 leading-tight mb-6"
            >
              Let's build
              <br />
              <span className="italic text-gradient-soft">something lovely</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-teal-900/55 leading-relaxed mb-8 font-light text-lg"
            >
              I'm always open to thoughtful collaborations, freelance projects, or
              just a friendly conversation about design and code.
            </motion.p>

            {/* Contact details */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="space-y-4 mb-10"
            >
              {[
                { icon: "✉️", label: "Email", value: personalInfo.email },
                { icon: "📍", label: "Location", value: personalInfo.location },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-4">
                  <div className="w-10 h-10 glass rounded-xl flex items-center justify-center text-lg flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-xs text-teal-900/40 uppercase tracking-wider">{item.label}</div>
                    <div className="text-sm font-medium text-teal-900">{item.value}</div>
                  </div>
                </div>
              ))}
            </motion.div>

            {/* Social links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="flex gap-3"
            >
              {[
                { label: "GitHub", icon: "🐙", href: "#" },
                { label: "LinkedIn", icon: "💼", href: "#" },
                { label: "Dribbble", icon: "🏀", href: "#" },
                { label: "Twitter", icon: "🐦", href: "#" },
              ].map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  title={s.label}
                  className="w-10 h-10 glass rounded-xl flex items-center justify-center text-lg hover:shadow-soft transition-shadow duration-200"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {s.icon}
                </motion.a>
              ))}
            </motion.div>
          </div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass rounded-3xl p-10 shadow-pastel text-center"
              >
                <div className="text-6xl mb-4 animate-float">🌸</div>
                <h3 className="font-display text-2xl font-semibold text-teal-950 mb-3">
                  Message Sent!
                </h3>
                <p className="text-teal-900/55 font-light">
                  Thank you for reaching out, {form.name}. I'll get back to you within 24 hours.
                </p>
                <motion.button
                  onClick={() => { setSubmitted(false); setForm({ name: "", email: "", message: "" }); }}
                  className="mt-6 text-sm text-sky-600 hover:text-sky-700 font-medium transition-colors"
                  whileHover={{ x: 2 }}
                >
                  Send another message →
                </motion.button>
              </motion.div>
            ) : (
              <div className="glass rounded-3xl p-8 shadow-card">
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-teal-900/50 uppercase tracking-wider mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      onFocus={() => setFocused("name")}
                      onBlur={() => setFocused(null)}
                      placeholder="Olivia Chen"
                      className={inputClass("name")}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-teal-900/50 uppercase tracking-wider mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      onFocus={() => setFocused("email")}
                      onBlur={() => setFocused(null)}
                      placeholder="olivia@studio.co"
                      className={inputClass("email")}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-teal-900/50 uppercase tracking-wider mb-2">
                      Message
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      onFocus={() => setFocused("message")}
                      onBlur={() => setFocused(null)}
                      rows={5}
                      placeholder="I'd love to collaborate on..."
                      className={`${inputClass("message")} resize-none`}
                    />
                  </div>

                  <motion.button
                    onClick={handleSubmit}
                    disabled={!form.name || !form.email || !form.message}
                    className="w-full py-4 bg-gradient-to-r from-teal-300 to-sky-200 text-white font-medium rounded-2xl shadow-pastel hover:shadow-glow transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed"
                    whileHover={{ scale: form.name && form.email && form.message ? 1.02 : 1 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Send Message ✨
                  </motion.button>

                  <p className="text-xs text-center text-teal-900/30">
                    No spam, ever. I reply within 24 hours.
                  </p>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
