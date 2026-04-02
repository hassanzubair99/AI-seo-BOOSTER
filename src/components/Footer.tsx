import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Twitter, Instagram, Youtube } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      alert("Thanks for joining the waitlist!");
      setEmail("");
    }
  };

  return (
    <footer className="px-6 pb-20 relative">
      {/* CTA Banner */}
      <div className="max-w-6xl mx-auto mb-32">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-[40px] border border-purple-500/20 bg-[#0a0118] p-12 md:p-24 overflow-hidden text-center group"
        >
          {/* Grid Background */}
          <div className="absolute inset-0 -z-10 opacity-20 pointer-events-none">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:48px_48px]" />
            <div className="absolute inset-0 bg-gradient-to-t from-purple-600/20 via-transparent to-transparent" />
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold text-white mb-10 tracking-tight">
            AI-driven SEO <br className="hidden sm:block" /> for everyone.
          </h2>

          <form onSubmit={handleSubmit} className="max-w-md mx-auto flex flex-col sm:flex-row gap-3 mb-6">
            <input 
              type="email" 
              placeholder="Your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 px-6 py-4 rounded-2xl bg-white/5 border border-white/10 text-white placeholder:text-white/20 focus:outline-none focus:border-purple-500/50 transition-colors"
              required
            />
            <button 
              type="submit"
              className="px-8 py-4 rounded-2xl bg-white text-black font-semibold hover:bg-purple-50 transition-all shadow-[0_0_20px_rgba(255,255,255,0.2)]"
            >
              Join waitlist
            </button>
          </form>

          <p className="text-purple-300/40 text-sm">
            No credit card required · 7-days free trial
          </p>
        </motion.div>
      </div>

      {/* Footer Links - Removed as per request */}
    </footer>
  );
}
