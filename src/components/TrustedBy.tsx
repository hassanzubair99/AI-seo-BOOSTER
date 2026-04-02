import React from 'react';
import { motion } from 'motion/react';
import { 
  Zap, 
  Wind, 
  Atom, 
  Activity, 
  Cloud, 
  Triangle, 
  Sun, 
  Layers 
} from 'lucide-react';

const companies = [
  { name: 'Acme Corp', icon: <Zap className="w-5 h-5" /> },
  { name: 'Echo Valley', icon: <Wind className="w-5 h-5" /> },
  { name: 'Quantum', icon: <Atom className="w-5 h-5" /> },
  { name: 'PULSE', icon: <Activity className="w-5 h-5" />, textOnly: true },
  { name: 'Outside', icon: <Cloud className="w-5 h-5" />, textOnly: true },
  { name: 'APEX', icon: <Triangle className="w-5 h-5" /> },
  { name: 'Celestial', icon: <Sun className="w-5 h-5" /> },
  { name: '2TWICE', icon: <Layers className="w-5 h-5" />, textOnly: true },
];

export default function TrustedBy() {
  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-5xl mx-auto text-center">
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-sm font-medium text-purple-300/40 uppercase tracking-[0.2em] mb-12"
        >
          Trusted by the world’s most innovative teams
        </motion.p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {companies.map((company, index) => (
            <motion.div
              key={company.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.02, backgroundColor: 'rgba(255, 255, 255, 0.05)' }}
              className="flex items-center justify-center gap-3 px-8 py-6 rounded-2xl border border-purple-500/10 bg-white/[0.02] transition-all cursor-default group"
            >
              {!company.textOnly && (
                <div className="text-white opacity-50 group-hover:opacity-100 transition-opacity">
                  {company.icon}
                </div>
              )}
              <span className={`text-white font-bold tracking-tight opacity-50 group-hover:opacity-100 transition-opacity ${
                company.textOnly ? 'text-xl' : 'text-lg'
              }`}>
                {company.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
