'use client';


import { motion } from 'framer-motion';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay },
});


export default function Hero() {
  return (
    <section id="hero" className="px-8 py-20 text-center border-b  border-white/8 bg-[#0a0f1a]/95 backdrop-blur-sm border-white/6">
      <motion.div {...fadeUp(0.1)}
        className="inline-flex items-center gap-2 text-xs px-4 py-1.5 rounded-full bg-blue-500/12 border border-blue-500/30 text-blue-300 mb-6"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
        Smart Home Automation
      </motion.div>

      <motion.p {...fadeUp(0.15)} className="text-sm text-white/30 mb-3">
        A smarter home, an easier life
      </motion.p>

      <motion.h1 {...fadeUp(0.2)} className="text-5xl font-medium text-white leading-tight mb-4">
        Your Home.<br />
        <span className="text-blue-400">Smarter Than Ever.</span>
      </motion.h1>

      <motion.p {...fadeUp(0.25)} className="text-base text-white/50 max-w-lg mx-auto leading-relaxed mb-10">
        "We design and install intelligent home systems — lighting, security, climate, and more — all controlled from your phone."
      </motion.p>

      <motion.div {...fadeUp(0.3)} className="flex gap-3 justify-center">
        <a
          href="#services"
          className="px-6 py-2.5 rounded-lg bg-blue-500 text-white text-sm hover:bg-blue-600 transition-colors"
        >
          Explore Services →
          </a>
        <a
        
          href="#projects"
          className="px-6 py-2.5 rounded-lg border border-white/20 text-white/70 text-sm hover:text-white transition-colors"
        >
          View Projects
        </a>
      </motion.div>

      <motion.div {...fadeUp(0.4)} className="flex gap-12 justify-center mt-16">
        {[
          { num:"+200", label: "Projects Done" },
          { num: "8", label: "Years Experience" },
          { num: "98%", label: "Client Satisfaction" },
        ].map((s) => (
          <div key={s.label} className="text-center">
            <div className="text-2xl font-medium text-white">{s.num}</div>
            <div className="text-xs text-white/40 mt-1">{s.label}</div>
          </div>
        ))}
      </motion.div>
    </section>
  );
}