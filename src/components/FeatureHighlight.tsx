import React from 'react';
import { motion } from 'motion/react';

export default function FeatureHighlight() {
  return (
    <section className="py-32 px-6 relative overflow-hidden">
      <div className="max-w-4xl mx-auto text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-tight leading-[1.1] bg-gradient-to-b from-white via-white to-purple-400/40 bg-clip-text text-transparent px-4"
        >
          Harness the power of AI, making <br className="hidden md:block" /> search engine optimization intuitive <br className="hidden md:block" /> and effective for all skill levels.
        </motion.h2>
      </div>
    </section>
  );
}
