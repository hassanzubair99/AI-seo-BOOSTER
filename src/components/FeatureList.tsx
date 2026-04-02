import React from 'react';
import { motion } from 'motion/react';
import { 
  LayoutDashboard, 
  LineChart, 
  Sparkles, 
  ListChecks, 
  Target, 
  Bell, 
  Link as LinkIcon, 
  Zap, 
  BarChart3 
} from 'lucide-react';

const features = [
  {
    icon: <LayoutDashboard className="w-5 h-5" />,
    title: "User-friendly dashboard",
    description: "Perform complex SEO audits and optimizations with a single click."
  },
  {
    icon: <LineChart className="w-5 h-5" />,
    title: "Visual reports",
    description: "Visual insights into your site's performance."
  },
  {
    icon: <Sparkles className="w-5 h-5" />,
    title: "Smart Keyword Generator",
    description: "Automatic suggestions and the best keywords to target."
  },
  {
    icon: <ListChecks className="w-5 h-5" />,
    title: "Content evaluation",
    description: "Simple corrections for immediate improvements."
  },
  {
    icon: <Target className="w-5 h-5" />,
    title: "SEO goal setting",
    description: "Helps you set and achieve SEO goals with guided assistance."
  },
  {
    icon: <Bell className="w-5 h-5" />,
    title: "Automated alerts",
    description: "Automatic notifications about your SEO health, including quick fixes."
  },
  {
    icon: <LinkIcon className="w-5 h-5" />,
    title: "Link Optimization Wizard",
    description: "Guides you through the process of creating and managing links."
  },
  {
    icon: <Zap className="w-5 h-5" />,
    title: "One-click optimization",
    description: "Perform complex SEO audits and optimizations with a single click."
  },
  {
    icon: <BarChart3 className="w-5 h-5" />,
    title: "Competitor reports",
    description: "Provides insights into competitors' keyword strategies and ranking."
  }
];

export default function FeatureList() {
  return (
    <section className="py-32 px-6 relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-20">
          {/* Section Title */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-2 lg:col-span-1 mb-4"
          >
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-[1.1]">
              Elevate your <br className="hidden sm:block" /> SEO efforts.
            </h2>
          </motion.div>

          {/* Features Grid */}
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="flex flex-col gap-4 group"
            >
              <div className="flex items-center gap-3 text-purple-400 group-hover:text-purple-300 transition-colors">
                {feature.icon}
                <h3 className="text-lg font-semibold text-white">{feature.title}</h3>
              </div>
              <p className="text-purple-300/40 leading-relaxed text-sm">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
