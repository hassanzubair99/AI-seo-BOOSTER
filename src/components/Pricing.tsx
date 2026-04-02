import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check } from 'lucide-react';

const plans = [
  {
    name: "Pricing",
    price: "$29",
    features: [
      "Keyword optimization",
      "Automated meta tags",
      "SEO monitoring",
      "Monthly reports"
    ],
    highlight: false
  },
  {
    name: "Pro",
    price: "$79",
    features: [
      "Keyword optimization",
      "Automated meta tags",
      "SEO monitoring",
      "Monthly reports",
      "Content suggestions",
      "Link optimization"
    ],
    highlight: true
  },
  {
    name: "Business",
    price: "$149",
    features: [
      "Keyword optimization",
      "Automated meta tags",
      "SEO monitoring",
      "Monthly reports",
      "Content suggestions",
      "Link optimization",
      "Multi-user access",
      "API integration"
    ],
    highlight: false
  }
];

export default function Pricing({ onJoinClick }: { onJoinClick: () => void }) {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <section className="py-32 px-6 relative overflow-hidden">
      <div className="max-w-6xl mx-auto text-center mb-20">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white mb-6"
        >
          Pricing
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-base sm:text-lg text-purple-300/60 max-w-xl mx-auto mb-10 px-4"
        >
          Choose the right plan to meet your SEO needs and start optimizing today.
        </motion.p>

        {/* Toggle Switch */}
        <div className="flex items-center justify-center gap-4 mb-16">
          <span className={`text-sm ${!isYearly ? 'text-white' : 'text-purple-300/40'}`}>Monthly</span>
          <button 
            onClick={() => setIsYearly(!isYearly)}
            className="w-12 h-6 rounded-full bg-purple-500/20 border border-purple-500/30 relative p-1 transition-colors hover:border-purple-500/50"
          >
            <motion.div 
              animate={{ x: isYearly ? 24 : 0 }}
              className="w-4 h-4 rounded-full bg-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.5)]"
            />
          </button>
          <span className={`text-sm ${isYearly ? 'text-white' : 'text-purple-300/40'}`}>Yearly</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative rounded-3xl p-8 border transition-all flex flex-col h-full ${
                plan.highlight 
                  ? 'border-purple-500/50 bg-purple-900/10 shadow-[0_0_40px_rgba(168,85,247,0.15)]' 
                  : 'border-purple-500/10 bg-white/[0.02] hover:border-purple-500/30'
              }`}
            >
              {plan.highlight && (
                <div className="absolute inset-0 -z-10 opacity-20 pointer-events-none overflow-hidden rounded-3xl">
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
                </div>
              )}

              <div className="text-left mb-8">
                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-bold text-white">{plan.price}</span>
                  <span className="text-purple-300/40 text-sm">/mo</span>
                </div>
              </div>

              <div className="flex-1">
                <ul className="space-y-4 mb-10">
                  {plan.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-center gap-3 text-left">
                      <Check className="w-4 h-4 text-purple-400 shrink-0" />
                      <span className="text-sm text-purple-200/70">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={onJoinClick}
                className={`w-full py-4 rounded-2xl font-semibold transition-all ${
                  plan.highlight
                    ? 'bg-purple-600 text-white hover:bg-purple-500 shadow-[0_0_20px_rgba(168,85,247,0.4)]'
                    : 'bg-white/5 text-white border border-white/10 hover:bg-white/10'
                }`}
              >
                Join waitlist
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
