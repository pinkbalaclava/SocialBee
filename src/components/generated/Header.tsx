"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Menu, X, Sparkles, ArrowRight } from 'lucide-react';
const navigationLinks = [{
  id: 'features',
  label: 'Features',
  href: '#features'
}, {
  id: 'how-it-works',
  label: 'How It Works',
  href: '#how-it-works'
}, {
  id: 'dashboard',
  label: 'Dashboard',
  href: '#dashboard'
}, {
  id: 'testimonials',
  label: 'Testimonials',
  href: '#testimonials'
}] as any[];
export const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const handleFacebookLogin = () => {
    const popup = window.open('https://www.facebook.com/v18.0/dialog/oauth?client_id=718397467784453&redirect_uri=https%3A%2F%2Fipkkjnsbfkfssxbjbdyy.supabase.co%2Fauth%2Fv1%2Fcallback&scope=email,public_profile,pages_read_user_content,pages_show_list,pages_manage_engagement,pages_read_engagement&response_type=code', 'facebook-login', 'width=600,height=800,scrollbars=yes,resizable=yes');
    if (popup) {
      const checkClosed = setInterval(() => {
        if (popup.closed) {
          clearInterval(checkClosed);
          window.location.href = 'https://theworkerbee.ai/dashboard/';
        }
      }, 1000);
    }
  };
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };
  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth'
      });
    }
  };
  return <header className="fixed top-0 left-0 right-0 z-50 bg-white/70 dark:bg-slate-950/70 backdrop-blur-2xl border-b border-slate-200/20 dark:border-slate-800/20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <motion.div initial={{
          opacity: 0,
          x: -20
        }} animate={{
          opacity: 1,
          x: 0
        }} transition={{
          duration: 0.6,
          ease: "easeOut"
        }} className="flex items-center space-x-3">
            <div className="relative">
              <div className="w-10 h-10 bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-violet-500/25">
                <MessageSquare className="w-5 h-5 text-white" />
              </div>
              <motion.div animate={{
              rotate: 360
            }} transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear"
            }} className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full flex items-center justify-center">
                <Sparkles className="w-2.5 h-2.5 text-white" />
              </motion.div>
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-slate-900 via-slate-800 to-slate-700 dark:from-white dark:via-slate-100 dark:to-slate-300 bg-clip-text text-transparent">
              Sentimentor
            </span>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navigationLinks.map((link, index) => <motion.a key={link.id} href={link.href} initial={{
            opacity: 0,
            y: -10
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.5,
            delay: index * 0.1
          }} onClick={e => {
            e.preventDefault();
            handleNavClick(link.href);
          }} className="relative px-4 py-2 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-all duration-300 font-medium rounded-xl hover:bg-slate-100/50 dark:hover:bg-slate-800/50 group">
                <span>
                  {link.label}
                </span>
                <motion.div className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-gradient-to-r from-violet-600 to-purple-600 rounded-full" whileHover={{
              width: "80%",
              x: "-50%"
            }} transition={{
              duration: 0.3
            }} />
              </motion.a>)}
          </nav>

          {/* CTA Button */}
          <motion.div initial={{
          opacity: 0,
          x: 20
        }} animate={{
          opacity: 1,
          x: 0
        }} transition={{
          duration: 0.6,
          delay: 0.2
        }} className="hidden lg:flex items-center space-x-4">
            <button className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors duration-300 font-medium">
              <span>Sign In</span>
            </button>
            <button onClick={handleFacebookLogin} className="group relative overflow-hidden bg-[#1877F2] hover:bg-[#166FE5] text-white px-6 py-3 rounded-2xl transition-all duration-300 font-semibold shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30 hover:scale-105">
              <span className="relative z-10 flex items-center space-x-2">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
                <span>Login with Facebook</span>
              </span>
            </button>
          </motion.div>

          {/* Mobile Menu Button */}
          <button onClick={toggleMobileMenu} className="lg:hidden p-3 rounded-2xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-300" aria-label="Toggle mobile menu">
            <motion.div animate={{
            rotate: isMobileMenuOpen ? 180 : 0
          }} transition={{
            duration: 0.3
          }}>
              {isMobileMenuOpen ? <X className="w-6 h-6 text-slate-700 dark:text-slate-300" /> : <Menu className="w-6 h-6 text-slate-700 dark:text-slate-300" />}
            </motion.div>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && <motion.div initial={{
        opacity: 0,
        height: 0
      }} animate={{
        opacity: 1,
        height: 'auto'
      }} exit={{
        opacity: 0,
        height: 0
      }} transition={{
        duration: 0.4,
        ease: "easeInOut"
      }} className="lg:hidden border-t border-slate-200/20 dark:border-slate-800/20 bg-white/90 dark:bg-slate-950/90 backdrop-blur-xl">
            <nav className="py-6 space-y-2">
              {navigationLinks.map((link, index) => <motion.a key={link.id} href={link.href} initial={{
            opacity: 0,
            x: -20
          }} animate={{
            opacity: 1,
            x: 0
          }} transition={{
            duration: 0.3,
            delay: index * 0.1
          }} onClick={e => {
            e.preventDefault();
            handleNavClick(link.href);
          }} className="block px-6 py-4 text-slate-700 dark:text-slate-300 hover:text-violet-600 dark:hover:text-violet-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 rounded-2xl transition-all duration-300 font-medium mx-4">
                  <span>
                    {link.label}
                  </span>
                </motion.a>)}
              
              <div className="px-4 pt-6 border-t border-slate-200/20 dark:border-slate-800/20 space-y-3">
                <button className="w-full text-center py-3 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors duration-300 font-medium">
                  <span>Sign In</span>
                </button>
                <button className="w-full bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 hover:from-violet-700 hover:via-purple-700 hover:to-indigo-700 text-white px-6 py-4 rounded-2xl transition-all duration-300 font-semibold shadow-lg shadow-violet-500/25 flex items-center justify-center space-x-2">
                  <span>Get Started</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </nav>
          </motion.div>}
      </div>
    </header>;
};