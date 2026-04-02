import Header from "./components/Header";
import Grainient from "./components/Grainient";
import DashboardPreview from "./components/DashboardPreview";
import TrustedBy from "./components/TrustedBy";
import FeatureHighlight from "./components/FeatureHighlight";
import FeatureGrid from "./components/FeatureGrid";
import FeatureList from "./components/FeatureList";
import Testimonials from "./components/Testimonials";
import Pricing from "./components/Pricing";
import Footer from "./components/Footer";
import { motion, AnimatePresence } from "motion/react";
import React, { useState } from "react";
import { X, CheckCircle2 } from "lucide-react";

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      setTimeout(() => {
        setIsModalOpen(false);
        setIsSubmitted(false);
        setEmail("");
      }, 2000);
    }
  };

  return (
    <div className="min-h-screen selection:bg-purple-500/30 relative">
      {/* Base Background Color */}
      <div className="fixed inset-0 bg-[#0a0118] -z-30" />
      
      {/* Grainient Background */}
      <div className="fixed inset-0 -z-20 opacity-60 pointer-events-none">
        <Grainient
          color1="#2e1065"
          color2="#1e1b4b"
          color3="#0a0118"
          timeSpeed={0.1}
          noiseScale={1.2}
          grainAmount={0.08}
          zoom={1.1}
        />
      </div>

      <Header onJoinClick={() => setIsModalOpen(true)} />
      
      <main className="relative pt-32 pb-20 px-6">
        {/* Background Glows */}
        <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[120%] h-[80%] bg-purple-600/10 blur-[120px] rounded-full -z-10" />
        <div className="absolute bottom-0 left-0 w-full h-[50%] bg-gradient-to-t from-purple-900/20 to-transparent -z-10" />

        <div className="max-w-5xl mx-auto text-center relative z-10 mb-12 md:mb-20">
          {/* Badge */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-purple-500/30 bg-purple-500/10 text-[10px] sm:text-xs font-medium mb-6 sm:mb-8"
          >
            <span className="bg-purple-500 text-white px-1.5 py-0.5 rounded-md text-[9px] sm:text-[10px] font-bold uppercase tracking-wider">New</span>
            <span className="text-purple-200">Latest integration just arrived</span>
          </motion.div>

          {/* Hero Title */}
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6 sm:mb-8 bg-gradient-to-b from-white via-white to-purple-400 bg-clip-text text-transparent leading-[1.1]"
          >
            Boost your <br className="hidden sm:block" /> rankings with AI.
          </motion.h1>

          {/* Hero Subtitle */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg md:text-xl text-purple-200/60 max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed px-4"
          >
            Elevate your site's visibility effortlessly with AI, where smart technology meets user-friendly SEO tools.
          </motion.p>

          {/* CTA Button */}
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsModalOpen(true)}
            className="px-6 sm:px-8 py-3 sm:py-4 rounded-xl sm:rounded-2xl bg-white text-black font-semibold text-base sm:text-lg hover:bg-purple-50 transition-all shadow-[0_0_30px_rgba(168,85,247,0.3)]"
          >
            Start for free
          </motion.button>
        </div>

        {/* Dashboard Preview Section */}
        <DashboardPreview />

        {/* Trusted By Section */}
        <TrustedBy />

        {/* Feature Highlight Section */}
        <FeatureHighlight />

        {/* Feature Grid Section */}
        <FeatureGrid />

        {/* Feature List Section */}
        <FeatureList />

        {/* Testimonials Section */}
        <Testimonials />

        {/* Pricing Section */}
        <Pricing onJoinClick={() => setIsModalOpen(true)} />

        {/* Footer Section */}
        <Footer />

      </main>

      {/* Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-md bg-[#1a0b2e] border border-purple-500/20 rounded-3xl p-8 shadow-[0_0_50px_rgba(168,85,247,0.2)]"
            >
              <button 
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 p-2 text-purple-300/50 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {isSubmitted ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8"
                >
                  <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-8 h-8 text-green-500" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">You're on the list!</h3>
                  <p className="text-purple-300/60">We'll notify you as soon as we launch.</p>
                </motion.div>
              ) : (
                <>
                  <h3 className="text-2xl font-bold mb-2">Join the Waitlist</h3>
                  <p className="text-purple-300/60 mb-6">Be the first to experience the future of AI-powered SEO.</p>
                  
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <input 
                      type="email" 
                      required
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-purple-900/20 border border-purple-500/30 text-white placeholder:text-purple-300/30 focus:outline-none focus:border-purple-500 transition-colors"
                    />
                    <button 
                      type="submit"
                      className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold shadow-[0_0_20px_rgba(168,85,247,0.3)] hover:shadow-[0_0_30px_rgba(168,85,247,0.5)] transition-all"
                    >
                      Get Early Access
                    </button>
                  </form>
                </>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
