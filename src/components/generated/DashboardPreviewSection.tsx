"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { BarChart3, MessageSquare, TrendingUp, Users, AlertTriangle, CheckCircle, Clock, Star, Sparkles, Eye, ArrowUpRight } from 'lucide-react';
const metricsData = [{
  id: 'positive',
  label: 'Positive',
  value: '78%',
  color: 'text-emerald-500',
  bgColor: 'bg-gradient-to-br from-emerald-50 to-green-50 dark:from-emerald-900/20 dark:to-green-900/20',
  barColor: 'bg-gradient-to-r from-emerald-500 to-green-500'
}, {
  id: 'neutral',
  label: 'Neutral',
  value: '18%',
  color: 'text-amber-500',
  bgColor: 'bg-gradient-to-br from-amber-50 to-yellow-50 dark:from-amber-900/20 dark:to-yellow-900/20',
  barColor: 'bg-gradient-to-r from-amber-500 to-yellow-500'
}, {
  id: 'negative',
  label: 'Negative',
  value: '4%',
  color: 'text-rose-500',
  bgColor: 'bg-gradient-to-br from-rose-50 to-red-50 dark:from-rose-900/20 dark:to-red-900/20',
  barColor: 'bg-gradient-to-r from-rose-500 to-red-500'
}] as any[];
const recentActivityData = [{
  id: 'activity-1',
  platform: 'Facebook',
  type: 'positive',
  message: 'Amazing customer service! Thank you for the quick response.',
  action: 'Auto-thanked',
  time: '2 min ago',
  icon: CheckCircle,
  color: 'text-emerald-500',
  bgColor: 'bg-gradient-to-r from-emerald-50 to-green-50 dark:from-emerald-900/20 dark:to-green-900/20'
}, {
  id: 'activity-2',
  platform: 'Twitter',
  type: 'lead',
  message: 'Looking for a social media management tool...',
  action: 'Lead captured',
  time: '5 min ago',
  icon: Users,
  color: 'text-blue-500',
  bgColor: 'bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20'
}, {
  id: 'activity-3',
  platform: 'Instagram',
  type: 'negative',
  message: 'Having issues with the latest update',
  action: 'Escalated to support',
  time: '8 min ago',
  icon: AlertTriangle,
  color: 'text-rose-500',
  bgColor: 'bg-gradient-to-r from-rose-50 to-red-50 dark:from-rose-900/20 dark:to-red-900/20'
}, {
  id: 'activity-4',
  platform: 'LinkedIn',
  type: 'neutral',
  message: 'Can you provide more information about pricing?',
  action: 'Auto-responded',
  time: '12 min ago',
  icon: MessageSquare,
  color: 'text-amber-500',
  bgColor: 'bg-gradient-to-r from-amber-50 to-yellow-50 dark:from-amber-900/20 dark:to-yellow-900/20'
}] as any[];
export const DashboardPreviewSection = () => {
  return <section id="dashboard" className="relative py-32 px-6 lg:px-8 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-violet-50/30 to-purple-50/50 dark:from-slate-950 dark:via-violet-950/20 dark:to-purple-950/30" />
      <div className="absolute top-0 left-1/3 w-96 h-96 bg-gradient-to-br from-indigo-400/5 to-blue-600/5 rounded-full blur-3xl" />
      
      <div className="relative max-w-7xl mx-auto">
        <motion.div initial={{
        opacity: 0,
        y: 30
      }} whileInView={{
        opacity: 1,
        y: 0
      }} viewport={{
        once: true
      }} transition={{
        duration: 0.8
      }} className="text-center mb-20">
          <motion.div initial={{
          scale: 0
        }} whileInView={{
          scale: 1
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.6,
          delay: 0.2,
          type: "spring",
          bounce: 0.4
        }} className="inline-flex items-center space-x-2 bg-gradient-to-r from-indigo-100 to-blue-100 dark:from-indigo-900/30 dark:to-blue-900/30 text-indigo-700 dark:text-indigo-300 px-6 py-3 rounded-full text-sm font-semibold border border-indigo-200/50 dark:border-indigo-800/50 mb-8">
            <Eye className="w-4 h-4" />
            <span>Live Dashboard Preview</span>
          </motion.div>
          
          <h2 className="text-5xl lg:text-6xl font-bold mb-8 leading-tight">
            <span className="block text-slate-900 dark:text-white">Powerful</span>
            <span className="block bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-600 bg-clip-text text-transparent">
              Dashboard Insights
            </span>
          </h2>
          <p className="text-xl lg:text-2xl text-slate-600 dark:text-slate-300 max-w-4xl mx-auto leading-relaxed font-light">
            <span>Get a complete view of your social media performance with real-time analytics and actionable insights that drive results.</span>
          </p>
        </motion.div>

        <motion.div initial={{
        opacity: 0,
        y: 40
      }} whileInView={{
        opacity: 1,
        y: 0
      }} viewport={{
        once: true
      }} transition={{
        duration: 0.8,
        delay: 0.3
      }} className="relative bg-white/60 dark:bg-slate-800/60 backdrop-blur-2xl border border-slate-200/50 dark:border-slate-700/50 rounded-3xl p-8 lg:p-12 shadow-2xl shadow-slate-900/5 dark:shadow-slate-900/20">
          {/* Dashboard Header */}
          <div className="flex items-center justify-between mb-12">
            <div>
              <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-3">
                <span>Social Media Overview</span>
              </h3>
              <p className="text-slate-600 dark:text-slate-300 text-lg">
                <span>Real-time sentiment analysis across all platforms</span>
              </p>
            </div>
            
            <div className="flex items-center space-x-3 bg-gradient-to-r from-emerald-100 to-green-100 dark:from-emerald-900/30 dark:to-green-900/30 text-emerald-700 dark:text-emerald-300 px-4 py-3 rounded-2xl border border-emerald-200/50 dark:border-emerald-800/50">
              <motion.div animate={{
              scale: [1, 1.2, 1]
            }} transition={{
              duration: 2,
              repeat: Infinity
            }} className="w-3 h-3 bg-emerald-500 rounded-full shadow-lg shadow-emerald-500/50" />
              <span className="font-semibold">Live</span>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-10">
            {/* Left Column - Metrics */}
            <div className="lg:col-span-1 space-y-8">
              <div>
                <h4 className="text-2xl font-bold text-slate-900 dark:text-white mb-8">
                  <span>Sentiment Distribution</span>
                </h4>
                <div className="space-y-6">
                  {metricsData.map((metric, index) => <motion.div key={metric.id} initial={{
                  opacity: 0,
                  x: -30
                }} whileInView={{
                  opacity: 1,
                  x: 0
                }} viewport={{
                  once: true
                }} transition={{
                  duration: 0.6,
                  delay: index * 0.2
                }} className={`${metric.bgColor} border border-slate-200/50 dark:border-slate-700/50 rounded-2xl p-6 hover:shadow-lg transition-all duration-300 group`}>
                      <div className="flex items-center justify-between mb-4">
                        <span className="font-bold text-slate-900 dark:text-white text-lg">
                          <span>
                            {metric.label}
                          </span>
                        </span>
                        <span className={`text-3xl font-black ${metric.color} group-hover:scale-110 transition-transform duration-300`}>
                          <span>
                            {metric.value}
                          </span>
                        </span>
                      </div>
                      <div className="bg-slate-200/50 dark:bg-slate-700/50 rounded-full h-3 overflow-hidden">
                        <motion.div initial={{
                      width: 0
                    }} whileInView={{
                      width: metric.value
                    }} viewport={{
                      once: true
                    }} transition={{
                      duration: 1.5,
                      delay: 0.8 + index * 0.2,
                      ease: "easeOut"
                    }} className={`h-3 rounded-full ${metric.barColor} shadow-lg`} />
                      </div>
                    </motion.div>)}
                </div>
              </div>

              <motion.div initial={{
              opacity: 0,
              y: 20
            }} whileInView={{
              opacity: 1,
              y: 0
            }} viewport={{
              once: true
            }} transition={{
              duration: 0.6,
              delay: 0.8
            }} className="bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800/50 dark:to-slate-700/50 rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
                    <BarChart3 className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-xl font-bold text-slate-900 dark:text-white">Today's Performance</span>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600 dark:text-slate-300 font-medium">Messages Processed</span>
                    <span className="text-2xl font-bold text-slate-900 dark:text-white">1,247</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600 dark:text-slate-300 font-medium">Auto Responses</span>
                    <span className="text-2xl font-bold text-emerald-600">892</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600 dark:text-slate-300 font-medium">Leads Captured</span>
                    <span className="text-2xl font-bold text-blue-600">23</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600 dark:text-slate-300 font-medium">Issues Escalated</span>
                    <span className="text-2xl font-bold text-rose-600">7</span>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Right Column - Activity Feed */}
            <div className="lg:col-span-2">
              <div className="flex items-center justify-between mb-8">
                <h4 className="text-2xl font-bold text-slate-900 dark:text-white">
                  <span>Recent Activity</span>
                </h4>
                <button className="flex items-center space-x-2 text-violet-600 dark:text-violet-400 hover:text-violet-700 dark:hover:text-violet-300 transition-colors duration-300 font-semibold">
                  <span>View All</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
              
              <div className="space-y-4 max-h-[500px] overflow-y-auto custom-scrollbar">
                {recentActivityData.map((activity, index) => <motion.div key={activity.id} initial={{
                opacity: 0,
                y: 20
              }} whileInView={{
                opacity: 1,
                y: 0
              }} viewport={{
                once: true
              }} transition={{
                duration: 0.6,
                delay: index * 0.1
              }} className={`${activity.bgColor} border border-slate-200/50 dark:border-slate-700/50 rounded-2xl p-6 hover:shadow-lg transition-all duration-300 group`}>
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-slate-600 to-slate-800 rounded-2xl flex items-center justify-center text-white font-bold shadow-lg group-hover:scale-110 transition-transform duration-300">
                        <span className="text-sm">
                          {activity.platform.slice(0, 2).toUpperCase()}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center space-x-3">
                            <span className="font-bold text-slate-900 dark:text-white">
                              <span>
                                {activity.platform}
                              </span>
                            </span>
                            <div className={`px-3 py-1 rounded-full text-xs font-bold border ${activity.color.replace('text-', 'bg-').replace('500', '100')} dark:${activity.color.replace('text-', 'bg-').replace('500', '900/30')} ${activity.color} border-current/20`}>
                              <span>
                                {activity.action}
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2 text-slate-500 dark:text-slate-400">
                            <Clock className="w-4 h-4" />
                            <span className="text-sm font-medium">
                              <span>
                                {activity.time}
                              </span>
                            </span>
                          </div>
                        </div>
                        <p className="text-slate-700 dark:text-slate-300 leading-relaxed mb-3 text-lg">
                          <span>
                            "{activity.message}"
                          </span>
                        </p>
                      </div>
                      <div className={`w-12 h-12 ${activity.color.replace('text-', 'bg-').replace('500', '100')} dark:${activity.color.replace('text-', 'bg-').replace('500', '900/30')} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                        <activity.icon className={`w-6 h-6 ${activity.color}`} />
                      </div>
                    </div>
                  </motion.div>)}
              </div>
            </div>
          </div>

          {/* Bottom Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-12 pt-8 border-t border-slate-200/50 dark:border-slate-700/50">
            <motion.div initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.6,
            delay: 1.0
          }} className="text-center group">
              <div className="text-3xl font-bold bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform duration-300">
                <span>99.2%</span>
              </div>
              <div className="text-slate-600 dark:text-slate-400 font-semibold">
                <span>Uptime</span>
              </div>
            </motion.div>
            
            <motion.div initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.6,
            delay: 1.1
          }} className="text-center group">
              <div className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform duration-300">
                <span>4.9</span>
              </div>
              <div className="flex items-center justify-center space-x-2 text-slate-600 dark:text-slate-400 font-semibold">
                <Star className="w-4 h-4 fill-current text-amber-500" />
                <span>Rating</span>
              </div>
            </motion.div>
            
            <motion.div initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.6,
            delay: 1.2
          }} className="text-center group">
              <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform duration-300">
                <span>2.3s</span>
              </div>
              <div className="text-slate-600 dark:text-slate-400 font-semibold">
                <span>Avg Response</span>
              </div>
            </motion.div>
            
            <motion.div initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.6,
            delay: 1.3
          }} className="text-center group">
              <div className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform duration-300">
                <span>15+</span>
              </div>
              <div className="text-slate-600 dark:text-slate-400 font-semibold">
                <span>Platforms</span>
              </div>
            </motion.div>
          </div>

          {/* Floating Decoration */}
          <motion.div animate={{
          rotate: 360
        }} transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear"
        }} className="absolute -top-4 -right-4 w-12 h-12 bg-gradient-to-br from-violet-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-xl shadow-violet-500/30">
            <Sparkles className="w-6 h-6 text-white" />
          </motion.div>
        </motion.div>
      </div>
    </section>;
};