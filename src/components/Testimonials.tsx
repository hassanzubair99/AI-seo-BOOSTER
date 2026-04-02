import React from 'react';
import { motion } from 'motion/react';

export default function Testimonials() {
  return (
    <section className="py-32 px-6 relative overflow-hidden">
      <div className="max-w-4xl mx-auto text-center mb-20">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl md:text-6xl font-bold tracking-tight text-white mb-6"
        >
          Our clients
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-lg text-purple-300/60 max-w-xl mx-auto"
        >
          Hear firsthand how our solutions have boosted online success for users like you.
        </motion.p>
      </div>

      <div className="max-w-5xl mx-auto relative">
        {/* Grid Lines Background */}
        <div className="absolute inset-0 flex items-center justify-center -z-10">
          <div className="w-full h-px bg-purple-500/10" />
          <div className="absolute w-px h-full bg-purple-500/10" />
          <div className="absolute top-1/4 w-full h-px bg-purple-500/5" />
          <div className="absolute bottom-1/4 w-full h-px bg-purple-500/5" />
          <div className="absolute left-1/4 h-full w-px bg-purple-500/5" />
          <div className="absolute right-1/4 h-full w-px bg-purple-500/5" />
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-center gap-12 p-8 md:p-12 rounded-3xl border border-purple-500/10 bg-[#0a0118]/50 backdrop-blur-sm"
        >
          {/* Avatar with Purple Overlay Effect */}
          <div className="relative group shrink-0">
            <div className="absolute inset-0 bg-purple-600/20 rounded-3xl group-hover:bg-purple-600/10 transition-colors" />
            <img 
              src="https://i.ibb.co/jkZ8KzVT/Avatar-3x-1.png" 
              alt="Talia Taylor" 
              className="w-64 h-64 md:w-80 md:h-80 object-cover rounded-3xl grayscale group-hover:grayscale-0 transition-all duration-500"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Quote Content */}
          <div className="flex-1 text-left">
            <p className="text-2xl md:text-3xl font-medium text-white leading-tight mb-8 italic">
              "This product has completely transformed how I manage my projects and deadlines"
            </p>
            <div>
              <h4 className="text-lg font-bold text-white">Talia Taylor</h4>
              <p className="text-purple-300/40">Digital Marketing Director @ Quantum</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
