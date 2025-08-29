"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Bell, User, LogOut, ChevronDown, TrendingUp, Clock, Bot, Activity, Facebook, Plus, CheckCircle, AlertTriangle, Star, Users, Target, BarChart3, Settings, Home, Menu, X, RefreshCw, Eye, ArrowUpRight, Sparkles } from 'lucide-react';

// Main metrics data
const mainMetrics = [{
  id: 'total-comments',
  title: 'Total Comments',
  value: '1,247',
  change: '+12.3%',
  trend: 'up',
  icon: MessageSquare,
  color: 'text-blue-500',
  bgColor: 'bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20'
}, {
  id: 'response-rate',
  title: 'Response Rate',
  value: '87%',
  change: '+5.2%',
  trend: 'up',
  icon: TrendingUp,
  color: 'text-emerald-500',
  bgColor: 'bg-gradient-to-br from-emerald-50 to-green-50 dark:from-emerald-900/20 dark:to-green-900/20'
}, {
  id: 'avg-response-time',
  title: 'Average Response Time',
  value: '2.3m',
  change: '-0.8m',
  trend: 'up',
  icon: Clock,
  color: 'text-violet-500',
  bgColor: 'bg-gradient-to-br from-violet-50 to-purple-50 dark:from-violet-900/20 dark:to-purple-900/20'
}, {
  id: 'bot-success-rate',
  title: 'Bot Success Rate',
  value: '94.2%',
  change: '+2.1%',
  trend: 'up',
  icon: Bot,
  color: 'text-amber-500',
  bgColor: 'bg-gradient-to-br from-amber-50 to-yellow-50 dark:from-amber-900/20 dark:to-yellow-900/20'
}] as any[];

// Heatmap data - simulating GitHub-style activity
const generateHeatmapData = () => {
  const data: Array<{
    week: number;
    day: number;
    activity: number;
    comments: number;
    sentiment: string | null;
    date: Date;
  }> = [];
  for (let week = 0; week < 52; week++) {
    for (let day = 0; day < 7; day++) {
      const activity = Math.floor(Math.random() * 5); // 0-4 activity level
      const comments = activity * Math.floor(Math.random() * 20) + Math.floor(Math.random() * 5);
      const sentiment = activity > 0 ? ['positive', 'neutral', 'negative'][Math.floor(Math.random() * 3)] : null;
      data.push({
        week,
        day,
        activity,
        comments,
        sentiment,
        date: new Date(2024, 0, week * 7 + day + 1)
      });
    }
  }
  return data;
};
const heatmapData = generateHeatmapData();

// Sentiment breakdown data
const sentimentData = [{
  label: 'Positive',
  value: 66,
  color: 'bg-emerald-500',
  textColor: 'text-emerald-500'
}, {
  label: 'Neutral',
  value: 24,
  color: 'bg-amber-500',
  textColor: 'text-amber-500'
}, {
  label: 'Negative',
  value: 10,
  color: 'bg-rose-500',
  textColor: 'text-rose-500'
}] as any[];

// Recent activity data
const recentActivity = [{
  id: 'activity-1',
  user: 'Sarah Johnson',
  avatar: 'SJ',
  platform: 'Facebook',
  message: 'Love the new features! The interface is so much cleaner now.',
  sentiment: 'positive',
  aiResponse: 'Thank you for the positive feedback! We\'re glad you\'re enjoying the updates.',
  time: '2 hours ago'
}, {
  id: 'activity-2',
  user: 'Mike Chen',
  avatar: 'MC',
  platform: 'Twitter',
  message: 'Having trouble with the mobile app login. Can someone help?',
  sentiment: 'negative',
  aiResponse: 'I\'ve escalated your issue to our support team. You should hear back within 30 minutes.',
  time: '3 hours ago'
}, {
  id: 'activity-3',
  user: 'Emma Davis',
  avatar: 'ED',
  platform: 'Instagram',
  message: 'What are your business hours? Need to contact support.',
  sentiment: 'neutral',
  aiResponse: 'Our support team is available Monday-Friday 9AM-6PM EST. You can also reach us 24/7 via chat.',
  time: '4 hours ago'
}, {
  id: 'activity-4',
  user: 'Alex Rodriguez',
  avatar: 'AR',
  platform: 'Facebook',
  message: 'Excellent customer service! Highly recommend this company.',
  sentiment: 'positive',
  aiResponse: 'Thank you so much for the recommendation! We truly appreciate your support.',
  time: '5 hours ago'
}, {
  id: 'activity-5',
  user: 'Lisa Wang',
  avatar: 'LW',
  platform: 'Twitter',
  message: 'The pricing seems a bit high compared to competitors.',
  sentiment: 'negative',
  aiResponse: 'I understand your concern. Let me connect you with our sales team to discuss our value proposition.',
  time: '6 hours ago'
}] as any[];

// Connected pages data
const connectedPages = [{
  id: 'techtoys',
  name: 'TechToys',
  status: 'connected',
  followers: '45.2K',
  platform: 'Facebook'
}, {
  id: 'workerbee',
  name: 'Workerbee.ai',
  status: 'pending',
  followers: '12.8K',
  platform: 'Facebook'
}] as any[];
export interface DashboardProps {
  user?: {
    name: string;
    email: string;
    avatar?: string;
  };
  onLogout?: () => void;
}
export default function Dashboard({
  user = {
    name: "Madison Faegifecgeaead",
    email: "madison@techtoys.com"
  },
  onLogout
}: DashboardProps) {
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [selectedPage, setSelectedPage] = useState(connectedPages[0]);
  const [isPageSelectorOpen, setIsPageSelectorOpen] = useState(false);
  const [hoveredHeatmapCell, setHoveredHeatmapCell] = useState<{
    week: number;
    day: number;
    activity: number;
    comments: number;
    sentiment: string | null;
    date: Date;
  } | null>(null);
  const [mousePosition, setMousePosition] = useState({
    x: 0,
    y: 0
  });
  const handleLogout = () => {
    onLogout?.();
  };
  const getActivityColor = (level: number) => {
    if (level === 0) return 'bg-slate-200/30 dark:bg-slate-700/30';
    if (level === 1) return 'bg-emerald-200';
    if (level === 2) return 'bg-emerald-300';
    if (level === 3) return 'bg-emerald-500';
    return 'bg-emerald-600';
  };
  const getSentimentIcon = (sentiment: string) => {
    switch (sentiment) {
      case 'positive':
        return <CheckCircle className="w-4 h-4 text-emerald-500" />;
      case 'negative':
        return <AlertTriangle className="w-4 h-4 text-rose-500" />;
      default:
        return <MessageSquare className="w-4 h-4 text-amber-500" />;
    }
  };
  const getSentimentBadge = (sentiment: string) => {
    switch (sentiment) {
      case 'positive':
        return 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 border-emerald-200/50 dark:border-emerald-800/50';
      case 'negative':
        return 'bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-300 border-rose-200/50 dark:border-rose-800/50';
      default:
        return 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 border-amber-200/50 dark:border-amber-800/50';
    }
  };
  return <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-white">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-violet-50/30 via-white to-purple-50/50 dark:from-slate-950 dark:via-violet-950/10 dark:to-purple-950/20" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-violet-400/5 to-purple-600/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-br from-indigo-400/5 to-blue-600/5 rounded-full blur-3xl" />

      {/* Header */}
      <header className="relative bg-white/70 dark:bg-slate-950/70 backdrop-blur-2xl border-b border-slate-200/20 dark:border-slate-800/20 sticky top-0 z-50">
        <div className="flex items-center justify-between h-20 px-6 lg:px-8 max-w-7xl mx-auto">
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

          {/* User Menu */}
          <div className="relative">
            <button onClick={() => setIsUserMenuOpen(!isUserMenuOpen)} className="flex items-center space-x-3 p-2 rounded-2xl hover:bg-slate-100/50 dark:hover:bg-slate-800/50 transition-all duration-300">
              <div className="w-10 h-10 bg-gradient-to-br from-violet-500 to-purple-600 rounded-2xl flex items-center justify-center text-white font-bold shadow-lg">
                <span>{user.name.charAt(0)}</span>
              </div>
              <div className="hidden md:block text-left">
                <p className="font-semibold text-slate-900 dark:text-white">{user.name}</p>
                <p className="text-sm text-slate-600 dark:text-slate-400">{user.email}</p>
              </div>
              <ChevronDown className="w-4 h-4 text-slate-400" />
            </button>
            
            {isUserMenuOpen && <motion.div initial={{
            opacity: 0,
            y: 10,
            scale: 0.95
          }} animate={{
            opacity: 1,
            y: 0,
            scale: 1
          }} exit={{
            opacity: 0,
            y: 10,
            scale: 0.95
          }} className="absolute right-0 top-14 w-64 bg-white/90 dark:bg-slate-800/90 backdrop-blur-xl border border-slate-200/50 dark:border-slate-700/50 rounded-2xl shadow-2xl shadow-slate-900/5 dark:shadow-slate-900/20 p-2 z-50">
                <div className="flex items-center space-x-3 p-3 mb-2 border-b border-slate-200/50 dark:border-slate-700/50">
                  <div className="w-12 h-12 bg-gradient-to-br from-violet-500 to-purple-600 rounded-2xl flex items-center justify-center text-white font-bold">
                    <span>{user.name.charAt(0)}</span>
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">{user.name}</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400">{user.email}</p>
                  </div>
                </div>
                <button className="w-full flex items-center space-x-3 p-3 rounded-xl hover:bg-slate-100/50 dark:hover:bg-slate-700/50 transition-all duration-300 text-left">
                  <User className="w-4 h-4 text-slate-500" />
                  <span className="text-slate-700 dark:text-slate-300">Profile Settings</span>
                </button>
                <button onClick={handleLogout} className="w-full flex items-center space-x-3 p-3 rounded-xl hover:bg-rose-50 dark:hover:bg-rose-900/20 transition-all duration-300 text-left text-rose-600 dark:text-rose-400">
                  <LogOut className="w-4 h-4" />
                  <span>Sign Out</span>
                </button>
              </motion.div>}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative py-12 px-6 lg:px-8 max-w-7xl mx-auto">
        {/* Page Header */}
        <motion.div initial={{
        opacity: 0,
        y: 30
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.8
      }} className="mb-12">
          <div className="flex items-center justify-between mb-8">
            <div>
              <motion.div initial={{
              scale: 0
            }} animate={{
              scale: 1
            }} transition={{
              duration: 0.6,
              delay: 0.2,
              type: "spring",
              bounce: 0.4
            }} className="inline-flex items-center space-x-2 bg-gradient-to-r from-violet-100 to-purple-100 dark:from-violet-900/30 dark:to-purple-900/30 text-violet-700 dark:text-violet-300 px-6 py-3 rounded-full text-sm font-semibold border border-violet-200/50 dark:border-violet-800/50 mb-6">
                <Eye className="w-4 h-4" />
                <span>Live Dashboard</span>
              </motion.div>
              <h1 className="text-5xl lg:text-6xl font-bold mb-4 leading-tight">
                <span className="block text-slate-900 dark:text-white">Dashboard</span>
                <span className="block bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
                  Overview
                </span>
              </h1>
              <p className="text-xl lg:text-2xl text-slate-600 dark:text-slate-300 leading-relaxed font-light max-w-2xl">
                Monitor your social media performance and engagement with real-time analytics and actionable insights.
              </p>
            </div>
            
            {/* Page Selector Dropdown */}
            <div className="relative">
              <button onClick={() => setIsPageSelectorOpen(!isPageSelectorOpen)} className="flex items-center space-x-3 bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl border border-slate-200/50 dark:border-slate-700/50 rounded-2xl px-6 py-4 hover:shadow-lg hover:shadow-slate-900/5 dark:hover:shadow-slate-900/20 transition-all duration-300">
                <Facebook className="w-5 h-5 text-blue-600" />
                <div className="text-left">
                  <p className="font-semibold text-slate-900 dark:text-white">{selectedPage.name}</p>
                  <div className="flex items-center space-x-2">
                    <div className={`w-2 h-2 rounded-full ${selectedPage.status === 'connected' ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                    <span className={`text-xs font-medium ${selectedPage.status === 'connected' ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'}`}>
                      {selectedPage.status === 'connected' ? 'Connected' : 'Pending'}
                    </span>
                  </div>
                </div>
                <ChevronDown className="w-4 h-4 text-slate-400" />
              </button>
              
              {isPageSelectorOpen && <motion.div initial={{
              opacity: 0,
              y: 10
            }} animate={{
              opacity: 1,
              y: 0
            }} className="absolute right-0 top-16 w-72 bg-white/90 dark:bg-slate-800/90 backdrop-blur-xl border border-slate-200/50 dark:border-slate-700/50 rounded-2xl shadow-2xl shadow-slate-900/5 dark:shadow-slate-900/20 p-2 z-50">
                  <div className="p-3 border-b border-slate-200/50 dark:border-slate-700/50">
                    <p className="font-semibold text-slate-900 dark:text-white">Connected Pages</p>
                  </div>
                  {connectedPages.map(page => <button key={page.id} onClick={() => {
                setSelectedPage(page);
                setIsPageSelectorOpen(false);
              }} className="w-full flex items-center space-x-3 p-3 rounded-xl hover:bg-slate-100/50 dark:hover:bg-slate-700/50 transition-all duration-300 text-left">
                      <Facebook className="w-5 h-5 text-blue-600" />
                      <div className="flex-1">
                        <p className="font-medium text-slate-900 dark:text-white">{page.name}</p>
                        <div className="flex items-center space-x-2">
                          <div className={`w-2 h-2 rounded-full ${page.status === 'connected' ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                          <span className={`text-xs ${page.status === 'connected' ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'}`}>
                            {page.status === 'connected' ? 'Connected' : 'Pending'}
                          </span>
                          <span className="text-xs text-slate-500">• {page.followers} followers</span>
                        </div>
                      </div>
                    </button>)}
                  <div className="p-3 border-t border-slate-200/50 dark:border-slate-700/50">
                    <button className="w-full flex items-center space-x-2 p-2 rounded-xl hover:bg-slate-100/50 dark:hover:bg-slate-700/50 transition-all duration-300 text-violet-600 dark:text-violet-400 font-medium">
                      <Plus className="w-4 h-4" />
                      <span>Add New Page</span>
                    </button>
                  </div>
                </motion.div>}
            </div>
          </div>
        </motion.div>

        {/* Main Metrics Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8 mb-12">
          {mainMetrics.map((metric, index) => <motion.div key={metric.id} initial={{
          opacity: 0,
          y: 40
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.8,
          delay: index * 0.2
        }} className={`${metric.bgColor} border border-slate-200/50 dark:border-slate-700/50 rounded-3xl p-8 hover:shadow-2xl hover:shadow-slate-900/5 dark:hover:shadow-slate-900/20 transition-all duration-500 group hover:scale-105 backdrop-blur-sm`}>
              <div className="flex items-center justify-between mb-6">
                <motion.div whileHover={{
              scale: 1.1,
              rotate: 5
            }} transition={{
              duration: 0.3
            }} className={`w-16 h-16 bg-gradient-to-br ${metric.color.replace('text-', 'from-').replace('500', '500')} to-${metric.color.replace('text-', '').replace('500', '600')} rounded-2xl flex items-center justify-center shadow-xl shadow-slate-900/10 group-hover:shadow-2xl`}>
                  <metric.icon className="w-8 h-8 text-white" />
                </motion.div>
                <div className={`flex items-center space-x-1 text-sm ${metric.trend === 'up' ? 'text-emerald-500' : 'text-rose-500'}`}>
                  <TrendingUp className={`w-4 h-4 ${metric.trend === 'down' ? 'rotate-180' : ''}`} />
                  <span className="font-medium">{metric.change}</span>
                </div>
              </div>
              <div>
                <h3 className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-2 group-hover:scale-110 transition-transform duration-300">{metric.value}</h3>
                <p className="text-slate-600 dark:text-slate-300 font-medium text-lg">{metric.title}</p>
              </div>
            </motion.div>)}
        </div>

        <div className="grid lg:grid-cols-3 gap-10">
          {/* Left Column - Heatmap & Sentiment */}
          <div className="lg:col-span-2 space-y-10">
            {/* GitHub-style Activity Heatmap */}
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
            delay: 0.4
          }} className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl border border-slate-200/50 dark:border-slate-700/50 rounded-3xl p-8 lg:p-10 hover:shadow-2xl hover:shadow-slate-900/5 dark:hover:shadow-slate-900/20 transition-all duration-500">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-2xl lg:text-3xl font-bold text-slate-900 dark:text-white mb-3">Comment Activity</h2>
                  <p className="text-slate-600 dark:text-slate-300 text-lg">1,247 comments in the last year</p>
                </div>
                <div className="flex items-center space-x-4 text-sm text-slate-500 dark:text-slate-400">
                  <span>Less</span>
                  <div className="flex space-x-1">
                    <div className="w-3 h-3 bg-slate-200/30 dark:bg-slate-700/30 rounded-sm" />
                    <div className="w-3 h-3 bg-emerald-200 rounded-sm" />
                    <div className="w-3 h-3 bg-emerald-300 rounded-sm" />
                    <div className="w-3 h-3 bg-emerald-500 rounded-sm" />
                    <div className="w-3 h-3 bg-emerald-600 rounded-sm" />
                  </div>
                  <span>More</span>
                </div>
              </div>
              
              {/* Heatmap Grid */}
              <div className="relative">
                {/* Month labels */}
                <div className="flex justify-between text-sm text-slate-500 dark:text-slate-400 mb-3 ml-8">
                  <span>Jan</span>
                  <span>Mar</span>
                  <span>May</span>
                  <span>Jul</span>
                  <span>Sep</span>
                  <span>Nov</span>
                </div>
                
                <div className="flex">
                  {/* Day labels */}
                  <div className="flex flex-col justify-between text-sm text-slate-500 dark:text-slate-400 mr-3 h-24">
                    <span>Mon</span>
                    <span>Wed</span>
                    <span>Fri</span>
                  </div>
                  
                  {/* Heatmap cells */}
                  <div className="grid grid-cols-52 gap-1 flex-1">
                    {heatmapData.map((cell, index) => <div key={index} className={`w-3 h-3 rounded-sm cursor-pointer transition-all duration-200 hover:ring-2 hover:ring-violet-400 hover:scale-110 ${getActivityColor(cell.activity)}`} onMouseEnter={e => {
                    setHoveredHeatmapCell(cell);
                    setMousePosition({
                      x: e.clientX,
                      y: e.clientY
                    });
                  }} onMouseLeave={() => setHoveredHeatmapCell(null)} />)}
                  </div>
                </div>
                
                {/* Tooltip */}
                {hoveredHeatmapCell && <div className="fixed bg-slate-900 dark:bg-slate-700 text-white text-sm rounded-xl p-4 shadow-2xl z-50 pointer-events-none backdrop-blur-sm" style={{
                left: mousePosition.x + 10,
                top: mousePosition.y - 60,
                transform: 'translateX(-50%)'
              }}>
                    <p className="font-semibold">{hoveredHeatmapCell.comments} comments</p>
                    <p className="text-slate-300">
                      {hoveredHeatmapCell.date.toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric'
                  })}
                    </p>
                    {hoveredHeatmapCell.sentiment && <p className={`text-sm mt-1 ${hoveredHeatmapCell.sentiment === 'positive' ? 'text-emerald-400' : hoveredHeatmapCell.sentiment === 'negative' ? 'text-rose-400' : 'text-amber-400'}`}>
                        Mostly {hoveredHeatmapCell.sentiment}
                      </p>}
                  </div>}
              </div>
            </motion.div>

            {/* Recent Activity Feed */}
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
            delay: 0.6
          }} className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl border border-slate-200/50 dark:border-slate-700/50 rounded-3xl p-8 lg:p-10 hover:shadow-2xl hover:shadow-slate-900/5 dark:hover:shadow-slate-900/20 transition-all duration-500">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center space-x-3">
                  <h2 className="text-2xl lg:text-3xl font-bold text-slate-900 dark:text-white">Recent Activity</h2>
                  <div className="flex items-center space-x-2 bg-gradient-to-r from-emerald-100 to-green-100 dark:from-emerald-900/30 dark:to-green-900/30 text-emerald-700 dark:text-emerald-300 px-4 py-2 rounded-full border border-emerald-200/50 dark:border-emerald-800/50">
                    <motion.div animate={{
                    scale: [1, 1.2, 1]
                  }} transition={{
                    duration: 2,
                    repeat: Infinity
                  }} className="w-2 h-2 bg-emerald-500 rounded-full shadow-lg shadow-emerald-500/50" />
                    <span className="text-sm font-semibold">Live</span>
                  </div>
                </div>
                <button className="p-3 rounded-2xl hover:bg-slate-100/50 dark:hover:bg-slate-700/50 transition-all duration-300">
                  <RefreshCw className="w-5 h-5 text-slate-500" />
                </button>
              </div>
              
              <div className="space-y-6 max-h-96 overflow-y-auto">
                {recentActivity.map((activity, index) => <motion.div key={activity.id} initial={{
                opacity: 0,
                x: -20
              }} whileInView={{
                opacity: 1,
                x: 0
              }} viewport={{
                once: true
              }} transition={{
                duration: 0.6,
                delay: index * 0.1
              }} className={`${activity.sentiment === 'positive' ? 'bg-gradient-to-r from-emerald-50 to-green-50 dark:from-emerald-900/20 dark:to-green-900/20 border-emerald-200/50 dark:border-emerald-800/50' : activity.sentiment === 'negative' ? 'bg-gradient-to-r from-rose-50 to-red-50 dark:from-rose-900/20 dark:to-red-900/20 border-rose-200/50 dark:border-rose-800/50' : 'bg-gradient-to-r from-amber-50 to-yellow-50 dark:from-amber-900/20 dark:to-yellow-900/20 border-amber-200/50 dark:border-amber-800/50'} border rounded-2xl p-6 hover:shadow-lg transition-all duration-300 group hover:scale-105`}>
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-violet-500 to-purple-600 rounded-2xl flex items-center justify-center text-white font-bold shadow-lg group-hover:scale-110 transition-transform duration-300">
                        {activity.avatar}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2 mb-3">
                          <span className="font-bold text-slate-900 dark:text-white text-lg">{activity.user}</span>
                          <span className="text-slate-500 dark:text-slate-400">•</span>
                          <span className="text-slate-600 dark:text-slate-400 font-medium">{activity.platform}</span>
                          <div className={`px-3 py-1 rounded-full text-xs font-bold border ${getSentimentBadge(activity.sentiment)}`}>
                            {activity.sentiment}
                          </div>
                          <span className="text-sm text-slate-400 ml-auto">{activity.time}</span>
                        </div>
                        <p className="text-slate-700 dark:text-slate-300 mb-4 text-lg leading-relaxed">"{activity.message}"</p>
                        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border border-blue-200/50 dark:border-blue-800/50 rounded-2xl p-4">
                          <div className="flex items-center space-x-2 mb-2">
                            <Bot className="w-4 h-4 text-blue-500" />
                            <span className="text-sm font-semibold text-blue-600 dark:text-blue-400">AI Response</span>
                          </div>
                          <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{activity.aiResponse}</p>
                        </div>
                      </div>
                      {getSentimentIcon(activity.sentiment)}
                    </div>
                  </motion.div>)}
              </div>
            </motion.div>
          </div>

          {/* Right Column - Sentiment Breakdown */}
          <div className="space-y-10">
            {/* Sentiment Pie Chart */}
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
            delay: 0.5
          }} className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl border border-slate-200/50 dark:border-slate-700/50 rounded-3xl p-8 lg:p-10 hover:shadow-2xl hover:shadow-slate-900/5 dark:hover:shadow-slate-900/20 transition-all duration-500">
              <h2 className="text-2xl lg:text-3xl font-bold text-slate-900 dark:text-white mb-8">Sentiment Breakdown</h2>
              
              {/* Pie Chart Visualization */}
              <div className="relative w-48 h-48 mx-auto mb-8">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  {/* Background circle */}
                  <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="8" className="text-slate-200 dark:text-slate-700" />
                  
                  {/* Sentiment segments */}
                  {sentimentData.map((segment, index) => {
                  const previousValues = sentimentData.slice(0, index).reduce((sum, s) => sum + s.value, 0);
                  const strokeDasharray = `${segment.value / 100 * 251.2} 251.2`;
                  const strokeDashoffset = -(previousValues / 100 * 251.2);
                  return <motion.circle key={segment.label} cx="50" cy="50" r="40" fill="none" strokeWidth="8" strokeDasharray={strokeDasharray} strokeDashoffset={strokeDashoffset} className={segment.color} initial={{
                    strokeDasharray: "0 251.2"
                  }} animate={{
                    strokeDasharray
                  }} transition={{
                    duration: 1,
                    delay: 0.5 + index * 0.2
                  }} />;
                })}
                </svg>
                
                {/* Center text */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-3xl font-bold text-slate-900 dark:text-white">1,247</span>
                  <span className="text-slate-600 dark:text-slate-400 font-medium">total comments</span>
                </div>
              </div>
              
              {/* Legend */}
              <div className="space-y-4">
                {sentimentData.map((segment, index) => <motion.div key={segment.label} initial={{
                opacity: 0,
                x: 20
              }} whileInView={{
                opacity: 1,
                x: 0
              }} viewport={{
                once: true
              }} transition={{
                duration: 0.5,
                delay: 0.7 + index * 0.1
              }} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`w-4 h-4 rounded-full ${segment.color}`} />
                      <span className="font-semibold text-slate-700 dark:text-slate-300 text-lg">{segment.label}</span>
                    </div>
                    <span className={`font-bold text-xl ${segment.textColor}`}>{segment.value}%</span>
                  </motion.div>)}
              </div>
            </motion.div>

            {/* Quick Stats */}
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
            delay: 0.7
          }} className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl border border-slate-200/50 dark:border-slate-700/50 rounded-3xl p-8 lg:p-10 hover:shadow-2xl hover:shadow-slate-900/5 dark:hover:shadow-slate-900/20 transition-all duration-500">
              <h2 className="text-2xl lg:text-3xl font-bold text-slate-900 dark:text-white mb-8">Performance Insights</h2>
              
              <div className="space-y-6">
                <div className="flex items-center justify-between p-6 bg-gradient-to-r from-emerald-50 to-green-50 dark:from-emerald-900/20 dark:to-green-900/20 rounded-2xl border border-emerald-200/50 dark:border-emerald-800/50 hover:shadow-lg transition-all duration-300">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl flex items-center justify-center shadow-lg">
                      <TrendingUp className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-bold text-emerald-700 dark:text-emerald-300 text-lg">Response Rate</p>
                      <p className="text-emerald-600 dark:text-emerald-400">Above industry average</p>
                    </div>
                  </div>
                  <span className="text-3xl font-bold text-emerald-600 dark:text-emerald-400">87%</span>
                </div>
                
                <div className="flex items-center justify-between p-6 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-2xl border border-blue-200/50 dark:border-blue-800/50 hover:shadow-lg transition-all duration-300">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg">
                      <Clock className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-bold text-blue-700 dark:text-blue-300 text-lg">Avg Response Time</p>
                      <p className="text-blue-600 dark:text-blue-400">Faster than yesterday</p>
                    </div>
                  </div>
                  <span className="text-3xl font-bold text-blue-600 dark:text-blue-400">2.3m</span>
                </div>
                
                <div className="flex items-center justify-between p-6 bg-gradient-to-r from-violet-50 to-purple-50 dark:from-violet-900/20 dark:to-purple-900/20 rounded-2xl border border-violet-200/50 dark:border-violet-800/50 hover:shadow-lg transition-all duration-300">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-violet-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                      <Bot className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-bold text-violet-700 dark:text-violet-300 text-lg">Bot Success Rate</p>
                      <p className="text-violet-600 dark:text-violet-400">Excellent performance</p>
                    </div>
                  </div>
                  <span className="text-3xl font-bold text-violet-600 dark:text-violet-400">94.2%</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Floating Decoration */}
        <motion.div animate={{
        rotate: 360
      }} transition={{
        duration: 20,
        repeat: Infinity,
        ease: "linear"
      }} className="fixed bottom-8 right-8 w-16 h-16 bg-gradient-to-br from-violet-500 to-purple-600 rounded-3xl flex items-center justify-center shadow-2xl shadow-violet-500/30 z-40">
          <Sparkles className="w-8 h-8 text-white" />
        </motion.div>
      </main>
    </div>;
}