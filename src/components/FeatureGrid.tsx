import React from 'react';
import { motion } from 'motion/react';
import { AreaChart, Area, ResponsiveContainer, Tooltip } from 'recharts';
import { ArrowUpRight, HelpCircle } from 'lucide-react';

const trafficData = [
  { name: 'Jun 12', value: 45000 },
  { name: 'Jun 14', value: 48000 },
  { name: 'Jun 16', value: 42000 },
  { name: 'Jun 18', value: 55000 },
  { name: 'Jun 20', value: 52000 },
  { name: 'Jun 22', value: 62000 },
  { name: 'Jun 24', value: 59800 },
];

export default function FeatureGrid() {
  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* SEO Goal Setting - Top Left (1/3) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="col-span-1 rounded-3xl border border-purple-500/10 bg-white/[0.02] p-6 sm:p-8 flex flex-col justify-between group hover:border-purple-500/30 transition-all"
          >
            <div className="relative h-40 sm:h-48 flex items-center justify-center mb-6 sm:mb-8">
              <div className="absolute inset-0 bg-purple-500/10 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
              <img 
                src="https://i.ibb.co/Jjp4C0mG/Visual.png" 
                alt="SEO Goal Setting" 
                className="w-32 h-32 sm:w-40 sm:h-40 object-contain relative z-10 drop-shadow-[0_0_20px_rgba(168,85,247,0.3)]"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-white mb-3">SEO goal setting</h3>
              <p className="text-sm sm:text-base text-purple-300/40 leading-relaxed">
                Helps you set and achieve SEO goals with guided assistance.
              </p>
            </div>
          </motion.div>

          {/* User-friendly Dashboard - Top Right (2/3) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="col-span-1 md:col-span-2 rounded-3xl border border-purple-500/10 bg-gradient-to-br from-purple-900/20 to-indigo-900/20 p-6 sm:p-8 relative overflow-hidden group hover:border-purple-500/30 transition-all min-h-[300px]"
          >
            <div className="flex flex-col h-full">
              <div className="relative flex-1 mb-6 sm:mb-8">
                {/* Dashboard Preview Mockup */}
                <div className="absolute top-0 right-0 w-[120%] h-[120%] bg-[#0a0118] rounded-2xl border border-purple-500/20 shadow-2xl transform translate-x-1/4 translate-y-4 opacity-40 group-hover:opacity-60 transition-opacity hidden sm:block">
                  <div className="p-4 border-b border-purple-500/10 flex gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-red-500/50" />
                    <div className="w-2 h-2 rounded-full bg-yellow-500/50" />
                    <div className="w-2 h-2 rounded-full bg-green-500/50" />
                  </div>
                  <div className="p-6">
                    <div className="w-1/3 h-4 bg-purple-500/20 rounded mb-4" />
                    <div className="w-full h-32 bg-purple-500/5 rounded border border-purple-500/10" />
                  </div>
                </div>
                
                <div className="relative z-10 pt-4 sm:pt-12">
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-3">User-friendly dashboard</h3>
                  <p className="text-sm sm:text-base text-purple-300/40 max-w-sm leading-relaxed">
                    Perform complex SEO audits and optimizations with a single click.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Traffic Chart - Bottom Left (2/3) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="col-span-1 md:col-span-2 rounded-3xl border border-purple-500/10 bg-white/[0.02] p-6 sm:p-8 group hover:border-purple-500/30 transition-all"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-white mb-2">Visual reports</h3>
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-2xl sm:text-3xl font-bold text-white">59.8K</span>
                  <span className="text-xs sm:text-sm font-medium text-green-400 flex items-center">
                    <ArrowUpRight className="w-3 h-3 mr-1" />
                    +10.7%
                  </span>
                </div>
                <p className="text-sm sm:text-base text-purple-300/40 leading-relaxed">
                  Visual insights into your site's performance.
                </p>
              </div>
              <HelpCircle className="w-5 h-5 text-purple-300/20" />
            </div>
            <div className="h-40 sm:h-48 w-full">
              <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                <AreaChart data={trafficData}>
                  <defs>
                    <linearGradient id="gridTraffic" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#a855f7" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#a855f7" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <Area type="monotone" dataKey="value" stroke="#a855f7" strokeWidth={2} fillOpacity={1} fill="url(#gridTraffic)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* 3D Glass Shape - Bottom Right (1/3) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="col-span-1 rounded-3xl border border-purple-500/10 bg-white/[0.02] p-6 sm:p-8 flex items-center justify-center group hover:border-purple-500/30 transition-all"
          >
            <div className="relative w-full h-full flex flex-col items-center justify-center">
              <div className="relative h-40 sm:h-48 flex items-center justify-center mb-6 sm:mb-8">
                <div className="absolute inset-0 bg-indigo-500/10 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                <img 
                  src="https://i.ibb.co/jqYTwGM/Visual-1.png" 
                  alt="Visual Element" 
                  className="w-40 h-40 sm:w-48 sm:h-48 object-contain relative z-10 drop-shadow-[0_0_20px_rgba(99,102,241,0.3)]"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="w-full text-left">
                <h3 className="text-lg sm:text-xl font-bold text-white mb-3">Smart Keyword Generator</h3>
                <p className="text-sm sm:text-base text-purple-300/40 leading-relaxed">
                  Automatic suggestions and the best keywords to target.
                </p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
