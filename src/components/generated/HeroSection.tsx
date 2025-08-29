"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play, MessageSquare, TrendingUp, Users, Sparkles, Zap, Brain, Target } from 'lucide-react';
const statsData = [{
  id: 'customers',
  value: "1K+",
  label: 'Happy Customers'
}, {
  id: 'messages',
  value: "120k",
  label: 'Messages Analyzed'
}, {
  id: 'platforms',
  value: "2",
  label: 'Social Platforms'
}, {
  id: 'accuracy',
  value: "97%",
  label: 'Accuracy Rate'
}] as any[];
export const HeroSection = () => {
  return <section className="relative pt-32 pb-24 px-6 lg:px-8 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-violet-50/50 via-white to-purple-50/30 dark:from-slate-950 dark:via-slate-900 dark:to-violet-950/20" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-violet-400/10 to-purple-600/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-br from-indigo-400/10 to-blue-600/10 rounded-full blur-3xl" />
      
      <div className="relative max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Content */}
          <div className="space-y-10">
            <motion.div initial={{
            opacity: 0,
            y: 40
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.8,
            ease: "easeOut"
          }} className="space-y-8">
              <div className="inline-flex items-center space-x-3 bg-gradient-to-r from-violet-100 to-purple-100 dark:from-violet-900/30 dark:to-purple-900/30 text-violet-700 dark:text-violet-300 px-6 py-3 rounded-full text-sm font-semibold border border-violet-200/50 dark:border-violet-800/50">
                <motion.div animate={{
                rotate: [0, 360]
              }} transition={{
                duration: 3,
                repeat: Infinity,
                ease: "linear"
              }}>
                  <Sparkles className="w-4 h-4" />
                </motion.div>
                <span>AI-Powered Social Media Intelligence</span>
              </div>
              
              <h1 className="text-5xl lg:text-7xl font-bold leading-[1.1] tracking-tight">
                <span className="block text-slate-900 dark:text-white">Transform Your</span>
                <span className="block bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
                  Social Presence
                </span>
                <span className="block text-slate-900 dark:text-white">with AI</span>
              </h1>
              
              <p className="text-xl lg:text-2xl text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl font-light">
                <span>Monitor sentiment, automate responses, and capture leads across all social platforms with our intelligent AI assistant. Turn every interaction into an opportunity.</span>
              </p>
            </motion.div>

            <motion.div initial={{
            opacity: 0,
            y: 30
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.8,
            delay: 0.3
          }} className="flex flex-col sm:flex-row gap-6">
              <button className="group relative overflow-hidden bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 hover:from-violet-700 hover:via-purple-700 hover:to-indigo-700 text-white px-10 py-5 rounded-2xl transition-all duration-300 font-semibold text-lg shadow-xl shadow-violet-500/25 hover:shadow-2xl hover:shadow-violet-500/30 hover:scale-105">
                <span className="relative z-10 flex items-center justify-center space-x-3">
                  <span>Start Free Trial</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </span>
                <motion.div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent" initial={{
                x: "-100%"
              }} whileHover={{
                x: "100%"
              }} transition={{
                duration: 0.6
              }} />
              </button>
              
              <button className="group flex items-center justify-center space-x-3 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 px-10 py-5 rounded-2xl transition-all duration-300 font-semibold text-lg shadow-lg hover:shadow-xl hover:scale-105">
                <div className="w-10 h-10 bg-gradient-to-br from-violet-100 to-purple-100 dark:from-violet-900/50 dark:to-purple-900/50 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Play className="w-5 h-5 text-violet-600 dark:text-violet-400" />
                </div>
                <span>Watch Demo</span>
              </button>
            </motion.div>

            {/* Stats */}
            <motion.div initial={{
            opacity: 0,
            y: 30
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.8,
            delay: 0.5
          }} className="grid grid-cols-2 lg:grid-cols-4 gap-8 pt-12">
              {statsData.map((stat, index) => <motion.div key={stat.id} initial={{
              scale: 0,
              opacity: 0
            }} animate={{
              scale: 1,
              opacity: 1
            }} transition={{
              duration: 0.6,
              delay: 0.7 + index * 0.1,
              type: "spring",
              bounce: 0.4
            }} className="text-center group">
                  <div className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform duration-300">
                    <span>
                      {stat.value}
                    </span>
                  </div>
                  <div className="text-sm lg:text-base text-slate-600 dark:text-slate-400 font-medium">
                    <span>
                      {stat.label}
                    </span>
                  </div>
                </motion.div>)}
            </motion.div>
          </div>

          {/* Right Column - Visual */}
          <motion.div initial={{
          opacity: 0,
          x: 40
        }} animate={{
          opacity: 1,
          x: 0
        }} transition={{
          duration: 0.8,
          delay: 0.4
        }} className="relative">
            <div className="relative bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl border border-slate-200/50 dark:border-slate-700/50 rounded-3xl p-8 lg:p-10 shadow-2xl shadow-slate-900/5 dark:shadow-slate-900/20">
              {/* Dashboard Preview */}
              <div className="space-y-8">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                    <span>Live Sentiment Analysis</span>
                  </h3>
                  <div className="flex items-center space-x-2 bg-emerald-100 dark:bg-emerald-900/30 px-3 py-2 rounded-full">
                    <motion.div animate={{
                    scale: [1, 1.2, 1]
                  }} transition={{
                    duration: 2,
                    repeat: Infinity
                  }} className="w-2 h-2 bg-emerald-500 rounded-full" />
                    <span className="text-sm font-semibold text-emerald-700 dark:text-emerald-300">Live</span>
                  </div>
                </div>
                
                <div className="grid grid-cols-3 gap-6">
                  <motion.div initial={{
                  scale: 0
                }} animate={{
                  scale: 1
                }} transition={{
                  duration: 0.6,
                  delay: 0.8,
                  type: "spring",
                  bounce: 0.4
                }} className="bg-gradient-to-br from-emerald-50 to-green-50 dark:from-emerald-900/20 dark:to-green-900/20 border border-emerald-200/50 dark:border-emerald-800/50 rounded-2xl p-6 text-center group hover:scale-105 transition-transform duration-300">
                    <TrendingUp className="w-8 h-8 text-emerald-500 mx-auto mb-3 group-hover:scale-110 transition-transform duration-300" />
                    <div className="text-3xl font-bold text-emerald-600 dark:text-emerald-400 mb-1">78%</div>
                    <div className="text-sm text-emerald-700 dark:text-emerald-300 font-medium">Positive</div>
                  </motion.div>
                  
                  <motion.div initial={{
                  scale: 0
                }} animate={{
                  scale: 1
                }} transition={{
                  duration: 0.6,
                  delay: 0.9,
                  type: "spring",
                  bounce: 0.4
                }} className="bg-gradient-to-br from-amber-50 to-yellow-50 dark:from-amber-900/20 dark:to-yellow-900/20 border border-amber-200/50 dark:border-amber-800/50 rounded-2xl p-6 text-center group hover:scale-105 transition-transform duration-300">
                    <Users className="w-8 h-8 text-amber-500 mx-auto mb-3 group-hover:scale-110 transition-transform duration-300" />
                    <div className="text-3xl font-bold text-amber-600 dark:text-amber-400 mb-1">18%</div>
                    <div className="text-sm text-amber-700 dark:text-amber-300 font-medium">Neutral</div>
                  </motion.div>
                  
                  <motion.div initial={{
                  scale: 0
                }} animate={{
                  scale: 1
                }} transition={{
                  duration: 0.6,
                  delay: 1.0,
                  type: "spring",
                  bounce: 0.4
                }} className="bg-gradient-to-br from-rose-50 to-red-50 dark:from-rose-900/20 dark:to-red-900/20 border border-rose-200/50 dark:border-rose-800/50 rounded-2xl p-6 text-center group hover:scale-105 transition-transform duration-300">
                    <MessageSquare className="w-8 h-8 text-rose-500 mx-auto mb-3 group-hover:scale-110 transition-transform duration-300" />
                    <div className="text-3xl font-bold text-rose-600 dark:text-rose-400 mb-1">4%</div>
                    <div className="text-sm text-rose-700 dark:text-rose-300 font-medium">Negative</div>
                  </motion.div>
                </div>
                
                <div className="space-y-4">
                  <motion.div initial={{
                  opacity: 0,
                  x: -20
                }} animate={{
                  opacity: 1,
                  x: 0
                }} transition={{
                  duration: 0.6,
                  delay: 1.1
                }} className="flex items-center space-x-4 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-2xl border border-blue-200/50 dark:border-blue-800/50">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg">
                      <span className="text-sm font-bold text-white">FB</span>
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-semibold text-slate-900 dark:text-white mb-1">
                        <span>New positive review detected</span>
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        <span>Auto-response sent • 2 min ago</span>
                      </div>
                    </div>
                    <motion.div animate={{
                    scale: [1, 1.2, 1]
                  }} transition={{
                    duration: 2,
                    repeat: Infinity
                  }} className="w-3 h-3 bg-emerald-500 rounded-full shadow-lg shadow-emerald-500/50" />
                  </motion.div>
                  
                  <motion.div initial={{
                  opacity: 0,
                  x: -20
                }} animate={{
                  opacity: 1,
                  x: 0
                }} transition={{
                  duration: 0.6,
                  delay: 1.2
                }} className="flex items-center space-x-4 p-4 bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20 rounded-2xl border border-cyan-200/50 dark:border-cyan-800/50">
                    <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg">
                      <span className="text-sm font-bold text-white">TW</span>
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-semibold text-slate-900 dark:text-white mb-1">
                        <span>Lead captured from Twitter</span>
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        <span>Added to CRM • 5 min ago</span>
                      </div>
                    </div>
                    <motion.div animate={{
                    scale: [1, 1.2, 1]
                  }} transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: 0.5
                  }} className="w-3 h-3 bg-blue-500 rounded-full shadow-lg shadow-blue-500/50" />
                  </motion.div>
                </div>
              </div>
            </div>
            
            {/* Floating Elements */}
            <motion.div animate={{
            y: [-15, 15, -15],
            rotate: [0, 5, 0]
          }} transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }} className="absolute -top-6 -right-6 w-16 h-16 bg-gradient-to-br from-violet-500 to-purple-600 rounded-3xl flex items-center justify-center shadow-xl shadow-violet-500/30">
              <Brain className="w-8 h-8 text-white" />
            </motion.div>
            
            <motion.div animate={{
            y: [15, -15, 15],
            rotate: [0, -5, 0]
          }} transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut"
          }} className="absolute -bottom-6 -left-6 w-16 h-16 bg-gradient-to-br from-emerald-500 to-green-600 rounded-3xl flex items-center justify-center shadow-xl shadow-emerald-500/30">
              <Zap className="w-8 h-8 text-white" />
            </motion.div>

            <motion.div animate={{
            y: [-10, 10, -10],
            rotate: [0, 3, 0]
          }} transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }} className="absolute top-1/2 -right-8 w-12 h-12 bg-gradient-to-br from-indigo-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/30">
              <Target className="w-6 h-6 text-white" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>;
};