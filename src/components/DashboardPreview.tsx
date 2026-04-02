import React from 'react';
import { motion } from 'motion/react';
import { 
  Eye, 
  BarChart3, 
  Sparkles, 
  Target, 
  FileText, 
  Link as LinkIcon, 
  Wand2, 
  Search, 
  Calendar, 
  Settings, 
  HelpCircle,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line
} from 'recharts';

const visibilityData = [
  { name: 'Jun 12', value: 8.5 },
  { name: 'Jun 14', value: 9.2 },
  { name: 'Jun 16', value: 8.8 },
  { name: 'Jun 18', value: 10.15 },
  { name: 'Jun 20', value: 9.5 },
  { name: 'Jun 22', value: 10.8 },
  { name: 'Jun 24', value: 10.15 },
];

const trafficData = [
  { name: 'Jun 12', value: 45000 },
  { name: 'Jun 14', value: 48000 },
  { name: 'Jun 16', value: 42000 },
  { name: 'Jun 18', value: 55000 },
  { name: 'Jun 20', value: 52000 },
  { name: 'Jun 22', value: 62000 },
  { name: 'Jun 24', value: 59800 },
];

const keywords = [
  { name: 'online payment processing', change: '...' },
  { name: 'secure transactions', change: '...' },
  { name: 'online transaction platform', change: '...' },
  { name: 'online shopping payments', change: '...' },
  { name: 'e-commerce payment gateway', change: '...' },
  { name: 'B2B payment processing', change: '...' },
  { name: 'safe online payments', change: '...' },
];

export default function DashboardPreview() {
  return (
    <section className="py-20 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-3xl border border-purple-500/20 bg-[#0a0118]/80 backdrop-blur-xl overflow-hidden shadow-[0_0_100px_rgba(168,85,247,0.1)]"
        >
          {/* Window Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-purple-500/10 bg-white/5">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
              <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
              <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
            </div>
            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-purple-300/30" />
                <input 
                  type="text" 
                  placeholder="Search" 
                  className="bg-purple-900/20 border border-purple-500/20 rounded-lg pl-10 pr-4 py-1.5 text-sm text-white focus:outline-none focus:border-purple-500/50 w-64"
                />
              </div>
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row min-h-[500px] md:h-[600px]">
            {/* Sidebar */}
            <aside className="w-full md:w-64 border-b md:border-b-0 md:border-r border-purple-500/10 p-4 overflow-x-auto custom-scrollbar">
              <nav className="flex md:flex-col gap-2 whitespace-nowrap">
                <SidebarItem icon={<Eye className="w-4 h-4" />} label="Overview" active />
                <SidebarItem icon={<BarChart3 className="w-4 h-4" />} label="Analytics" />
                <SidebarItem icon={<Sparkles className="w-4 h-4" />} label="Keywords" />
                <SidebarItem icon={<Target className="w-4 h-4" />} label="Goals" />
                <SidebarItem icon={<FileText className="w-4 h-4" />} label="Content" />
              </nav>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto p-4 md:p-8 custom-scrollbar">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                <div>
                  <h2 className="text-xl font-bold text-white">Site Overview</h2>
                  <p className="text-sm text-purple-300/40">www.website.com ↗</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-purple-500/20 bg-purple-500/5 text-sm text-purple-200">
                    <Calendar className="w-4 h-4" />
                    <span className="hidden xs:inline">Jun 24 → Today</span>
                    <span className="xs:hidden">Today</span>
                  </div>
                  <button className="p-2 rounded-lg border border-purple-500/20 bg-purple-500/5 text-purple-200 hover:bg-purple-500/10 transition-colors">
                    <Settings className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                {/* Visibility Card */}
                <div className="p-6 rounded-2xl border border-purple-500/10 bg-white/5 relative group">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-medium text-purple-300/60 uppercase tracking-wider">Visibility</h3>
                    <HelpCircle className="w-4 h-4 text-purple-300/20" />
                  </div>
                  <div className="flex items-baseline gap-2 mb-6">
                    <span className="text-3xl font-bold text-white">10.15%</span>
                    <span className="text-sm font-medium text-green-400 flex items-center">
                      <ArrowUpRight className="w-3 h-3 mr-1" />
                      +5.6%
                    </span>
                  </div>
                  <div className="h-48 w-full">
                    <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                      <AreaChart data={visibilityData}>
                        <defs>
                          <linearGradient id="colorVis" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#a855f7" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#a855f7" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <Tooltip 
                          contentStyle={{ backgroundColor: '#1a0b2e', border: '1px solid rgba(168, 85, 247, 0.2)', borderRadius: '12px' }}
                          itemStyle={{ color: '#fff' }}
                        />
                        <Area type="monotone" dataKey="value" stroke="#a855f7" strokeWidth={2} fillOpacity={1} fill="url(#colorVis)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Keywords Card */}
                <div className="p-6 rounded-2xl border border-purple-500/10 bg-white/5">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-medium text-purple-300/60 uppercase tracking-wider">Organic Keywords</h3>
                    <HelpCircle className="w-4 h-4 text-purple-300/20" />
                  </div>
                  <div className="flex items-baseline gap-2 mb-6">
                    <span className="text-3xl font-bold text-white">35.6K</span>
                    <span className="text-sm font-medium text-red-400 flex items-center">
                      <ArrowDownRight className="w-3 h-3 mr-1" />
                      -2.5%
                    </span>
                  </div>
                  <div className="space-y-3">
                    <p className="text-xs font-bold text-purple-300/40 uppercase tracking-widest mb-4">Top Keywords</p>
                    {keywords.map((kw, i) => (
                      <div key={i} className="flex items-center justify-between group cursor-pointer">
                        <div className="flex items-center gap-3">
                          <div className="w-1.5 h-1.5 rounded-full bg-purple-500/40 group-hover:bg-purple-500 transition-colors" />
                          <span className="text-sm text-purple-200 group-hover:text-white transition-colors">{kw.name}</span>
                        </div>
                        <span className="text-purple-300/20 group-hover:text-purple-300/40 transition-colors">{kw.change}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Traffic Card */}
              <div className="p-6 rounded-2xl border border-purple-500/10 bg-white/5">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-medium text-purple-300/60 uppercase tracking-wider">Traffic</h3>
                  <HelpCircle className="w-4 h-4 text-purple-300/20" />
                </div>
                <div className="flex items-baseline gap-2 mb-6">
                  <span className="text-3xl font-bold text-white">59.8K</span>
                  <span className="text-sm font-medium text-green-400 flex items-center">
                    <ArrowUpRight className="w-3 h-3 mr-1" />
                    +10.7%
                  </span>
                </div>
                <div className="h-48 w-full">
                  <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                    <AreaChart data={trafficData}>
                      <defs>
                        <linearGradient id="colorTraffic" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#1a0b2e', border: '1px solid rgba(168, 85, 247, 0.2)', borderRadius: '12px' }}
                        itemStyle={{ color: '#fff' }}
                      />
                      <Area type="monotone" dataKey="value" stroke="#6366f1" strokeWidth={2} fillOpacity={1} fill="url(#colorTraffic)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </main>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function SidebarItem({ icon, label, active = false }: { icon: React.ReactNode; label: string; active?: boolean }) {
  return (
    <div className={`flex items-center gap-3 px-4 py-2 rounded-xl text-sm font-medium transition-all cursor-pointer ${
      active 
        ? 'bg-purple-500/10 text-white border border-purple-500/20' 
        : 'text-purple-300/40 hover:text-purple-300/60 hover:bg-white/5'
    }`}>
      {icon}
      <span className="truncate">{label}</span>
    </div>
  );
}
