import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, Menu, X } from "lucide-react";
import React, { useState } from "react";

export default function Header({ onJoinClick }: { onJoinClick: () => void }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <motion.header 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 bg-[#0a0118]/50 backdrop-blur-md border-b border-purple-500/10"
    >
      {/* Logo */}
      <div className="flex items-center gap-2">
        <div className="relative w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center overflow-hidden shadow-[0_0_15px_rgba(168,85,247,0.5)]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.8)_0%,transparent_70%)] opacity-50" />
          <div className="w-3 h-3 bg-white rounded-full blur-[1px]" />
        </div>
        <span className="font-bold text-white tracking-tight md:hidden">AI Kit</span>
      </div>

      {/* Desktop Navigation */}
      <nav className="hidden md:flex items-center gap-1 px-4 py-2 rounded-full border border-purple-500/10 bg-purple-500/5 backdrop-blur-sm">
        <NavItem label="Features" hasDropdown />
        <NavItem label="Developers" />
        <NavItem label="Company" hasDropdown />
        <NavItem label="Blog" />
        <NavItem label="Changelog" />
      </nav>

      {/* Action Buttons */}
      <div className="flex items-center gap-3">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onJoinClick}
          className="hidden sm:block px-5 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-medium text-sm shadow-[0_0_20px_rgba(147,51,234,0.3)] hover:shadow-[0_0_25px_rgba(147,51,234,0.5)] transition-all border border-white/10"
        >
          Join waitlist
        </motion.button>
        
        {/* Mobile Menu Toggle */}
        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden p-2 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-200"
        >
          {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Navigation Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-[#0a0118] border-b border-purple-500/10 p-6 md:hidden flex flex-col gap-4 shadow-2xl"
          >
            <MobileNavItem label="Features" />
            <MobileNavItem label="Developers" />
            <MobileNavItem label="Company" />
            <MobileNavItem label="Blog" />
            <MobileNavItem label="Changelog" />
            <button
              onClick={() => {
                onJoinClick();
                setIsMenuOpen(false);
              }}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold text-center"
            >
              Join waitlist
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

function NavItem({ label, hasDropdown = false }: { label: string; hasDropdown?: boolean }) {
  return (
    <motion.a
      href="#"
      className="flex items-center gap-1 px-4 py-1.5 text-sm font-medium text-gray-400 hover:text-white transition-colors rounded-full hover:bg-white/5"
    >
      {label}
      {hasDropdown && <ChevronDown className="w-4 h-4 opacity-50" />}
    </motion.a>
  );
}

function MobileNavItem({ label }: { label: string }) {
  return (
    <a href="#" className="text-lg font-medium text-purple-200 hover:text-white transition-colors py-2 border-b border-white/5">
      {label}
    </a>
  );
}
