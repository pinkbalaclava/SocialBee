"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Bell, User, LogOut, ChevronDown, TrendingUp, Clock, Bot, Activity, Facebook, Plus, CheckCircle, AlertTriangle, Star, Users, Target, BarChart3, Settings, Home, Menu, X, RefreshCw, Eye, ArrowUpRight, Calendar, Search, Filter, MoreHorizontal, Edit3, Send, Flag, Check, ChevronLeft, ChevronRight, Download, Trash2, Heart, Share2, ExternalLink } from 'lucide-react';

// Mock data for comments
const commentsData = [{
  id: 'comment-1',
  postThumbnail: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=64&h=64&fit=crop&crop=center',
  postText: 'Excited to announce our new product launch! 🚀',
  commentText: 'This looks amazing! When will it be available in stores? I\'ve been waiting for something like this for months.',
  commenterName: 'Sarah Johnson',
  commenterAvatar: 'SJ',
  followerCount: '2.3K',
  sentiment: 'positive',
  status: 'responded',
  timestamp: '2 hours ago',
  botResponse: 'Thank you for your interest! Our new product will be available in stores starting next Monday. You can also pre-order online with free shipping.'
}, {
  id: 'comment-2',
  postThumbnail: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=64&h=64&fit=crop&crop=center',
  postText: 'Behind the scenes of our latest campaign shoot 📸',
  commentText: 'The quality has really gone downhill lately. Very disappointed with my recent purchase.',
  commenterName: 'Mike Chen',
  commenterAvatar: 'MC',
  followerCount: '892',
  sentiment: 'negative',
  status: 'escalated',
  timestamp: '3 hours ago',
  botResponse: 'I\'m sorry to hear about your experience. I\'ve escalated this to our customer service team who will contact you within the hour.'
}, {
  id: 'comment-3',
  postThumbnail: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=64&h=64&fit=crop&crop=center',
  postText: 'Customer spotlight: How TechCorp increased efficiency by 300%',
  commentText: 'What are your pricing plans? Looking for something for a small business.',
  commenterName: 'Emma Davis',
  commenterAvatar: 'ED',
  followerCount: '1.5K',
  sentiment: 'neutral',
  status: 'pending',
  timestamp: '4 hours ago',
  botResponse: ''
}, {
  id: 'comment-4',
  postThumbnail: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=64&h=64&fit=crop&crop=center',
  postText: 'Tips for better social media engagement 💡',
  commentText: 'Love these tips! Your content is always so helpful and well-researched.',
  commenterName: 'Alex Rodriguez',
  commenterAvatar: 'AR',
  followerCount: '5.7K',
  sentiment: 'positive',
  status: 'responded',
  timestamp: '5 hours ago',
  botResponse: 'Thank you so much! We\'re glad you find our content valuable. Stay tuned for more insights!'
}, {
  id: 'comment-5',
  postThumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=64&h=64&fit=crop&crop=center',
  postText: 'Q3 results are in! Record-breaking quarter 📈',
  commentText: 'How do I cancel my subscription? The process is confusing.',
  commenterName: 'Lisa Wang',
  commenterAvatar: 'LW',
  followerCount: '432',
  sentiment: 'negative',
  status: 'pending',
  timestamp: '6 hours ago',
  botResponse: ''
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
  status: 'connected',
  followers: '12.8K',
  platform: 'Facebook'
}] as any[];

// Statistics data
const statsData = {
  avgResponseTime: '2.3m',
  escalationRate: '8.2%',
  totalComments: 1247,
  responseRate: '87%',
  sentimentDistribution: {
    positive: 66,
    neutral: 24,
    negative: 10
  }
};
export interface AdminPanelProps {
  user?: {
    name: string;
    email: string;
    avatar?: string;
  };
  onLogout?: () => void;
}
export default function AdminPanel({
  user = {
    name: "Madison Faegifecgeaead",
    email: "madison@techtoys.com"
  },
  onLogout
}: AdminPanelProps) {
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [selectedPage, setSelectedPage] = useState(connectedPages[0]);
  const [isPageSelectorOpen, setIsPageSelectorOpen] = useState(false);
  const [selectedDateRange, setSelectedDateRange] = useState('Last 7 days');
  const [selectedSentiment, setSelectedSentiment] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedComments, setSelectedComments] = useState<string[]>([]);
  const [showDetailModal, setShowDetailModal] = useState<string | null>(null);
  const [editingResponse, setEditingResponse] = useState<string | null>(null);
  const [customResponse, setCustomResponse] = useState('');
  const handleLogout = () => {
    onLogout?.();
  };
  const getSentimentBadge = (sentiment: string) => {
    switch (sentiment) {
      case 'positive':
        return 'bg-green-500/10 text-green-500 border-green-500/20';
      case 'negative':
        return 'bg-red-500/10 text-red-500 border-red-500/20';
      default:
        return 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20';
    }
  };
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'responded':
        return 'bg-green-500/10 text-green-500 border-green-500/20';
      case 'escalated':
        return 'bg-orange-500/10 text-orange-500 border-orange-500/20';
      default:
        return 'bg-slate-500/10 text-slate-500 border-slate-500/20';
    }
  };
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'responded':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'escalated':
        return <Flag className="w-4 h-4 text-orange-500" />;
      default:
        return <Clock className="w-4 h-4 text-slate-500" />;
    }
  };
  const filteredComments = commentsData.filter(comment => {
    const matchesSearch = searchQuery === '' || comment.commentText.toLowerCase().includes(searchQuery.toLowerCase()) || comment.commenterName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSentiment = selectedSentiment === 'All' || comment.sentiment === selectedSentiment.toLowerCase();
    const matchesStatus = selectedStatus === 'All' || comment.status === selectedStatus.toLowerCase();
    return matchesSearch && matchesSentiment && matchesStatus;
  });
  const selectedComment = showDetailModal ? commentsData.find(c => c.id === showDetailModal) : null;
  const toggleCommentSelection = (commentId: string) => {
    setSelectedComments(prev => prev.includes(commentId) ? prev.filter(id => id !== commentId) : [...prev, commentId]);
  };
  const selectAllComments = () => {
    setSelectedComments(filteredComments.map(c => c.id));
  };
  const clearSelection = () => {
    setSelectedComments([]);
  };
  return <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-800">
      {/* Header */}
      <header className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-slate-200/50 dark:border-slate-700/50 sticky top-0 z-50">
        <div className="flex items-center justify-between h-20 px-8">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
              <MessageSquare className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-300 bg-clip-text text-transparent">
              Sentimentor
            </span>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <button className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 font-medium">
              <MessageSquare className="w-4 h-4" />
              <span>Comments</span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 font-medium transition-colors">
              <BarChart3 className="w-4 h-4" />
              <span>Analytics</span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 font-medium transition-colors">
              <Settings className="w-4 h-4" />
              <span>Settings</span>
            </button>
          </nav>

          {/* User Menu */}
          <div className="relative">
            <button onClick={() => setIsUserMenuOpen(!isUserMenuOpen)} className="flex items-center space-x-3 p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-200">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center text-white font-bold shadow-lg">
                <span>{user.name.charAt(0)}</span>
              </div>
              <div className="hidden md:block text-left">
                <p className="font-semibold text-slate-900 dark:text-white">{user.name}</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">{user.email}</p>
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
          }} className="absolute right-0 top-14 w-64 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-xl p-2 z-50">
                <div className="flex items-center space-x-3 p-3 mb-2 border-b border-slate-100 dark:border-slate-700">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center text-white font-bold">
                    <span>{user.name.charAt(0)}</span>
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">{user.name}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{user.email}</p>
                  </div>
                </div>
                <button className="w-full flex items-center space-x-3 p-3 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors duration-200 text-left">
                  <User className="w-4 h-4 text-slate-500" />
                  <span className="text-slate-700 dark:text-slate-300">Profile Settings</span>
                </button>
                <button onClick={handleLogout} className="w-full flex items-center space-x-3 p-3 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors duration-200 text-left text-red-600 dark:text-red-400">
                  <LogOut className="w-4 h-4" />
                  <span>Sign Out</span>
                </button>
              </motion.div>}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex">
        {/* Statistics Sidebar */}
        <aside className="hidden xl:block w-80 bg-white/50 dark:bg-slate-900/50 border-r border-slate-200/50 dark:border-slate-700/50 p-6">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-6">Performance Insights</h2>
          
          {/* Key Metrics */}
          <div className="space-y-4 mb-8">
            <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-slate-600 dark:text-slate-400">Avg Response Time</span>
                <TrendingUp className="w-4 h-4 text-green-500" />
              </div>
              <div className="text-2xl font-bold text-slate-900 dark:text-white">{statsData.avgResponseTime}</div>
              <div className="text-xs text-green-500">-0.8m from yesterday</div>
            </div>

            <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-slate-600 dark:text-slate-400">Escalation Rate</span>
                <Flag className="w-4 h-4 text-orange-500" />
              </div>
              <div className="text-2xl font-bold text-slate-900 dark:text-white">{statsData.escalationRate}</div>
              <div className="text-xs text-orange-500">+1.2% from last week</div>
            </div>
          </div>

          {/* Sentiment Distribution */}
          <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-6 mb-6">
            <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Sentiment Distribution</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-slate-600 dark:text-slate-400">Positive</span>
                </div>
                <span className="font-semibold text-green-500">{statsData.sentimentDistribution.positive}%</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <span className="text-sm text-slate-600 dark:text-slate-400">Neutral</span>
                </div>
                <span className="font-semibold text-yellow-500">{statsData.sentimentDistribution.neutral}%</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <span className="text-sm text-slate-600 dark:text-slate-400">Negative</span>
                </div>
                <span className="font-semibold text-red-500">{statsData.sentimentDistribution.negative}%</span>
              </div>
            </div>
          </div>

          {/* Daily Activity Chart */}
          <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-6">
            <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Daily Activity</h3>
            <div className="space-y-2">
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => <div key={day} className="flex items-center justify-between">
                  <span className="text-xs text-slate-500 w-8">{day}</span>
                  <div className="flex-1 mx-2">
                    <div className="h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                      <motion.div initial={{
                    width: 0
                  }} animate={{
                    width: `${Math.random() * 100}%`
                  }} transition={{
                    duration: 1,
                    delay: index * 0.1
                  }} className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full" />
                    </div>
                  </div>
                  <span className="text-xs text-slate-500 w-8 text-right">{Math.floor(Math.random() * 50) + 10}</span>
                </div>)}
            </div>
          </div>
        </aside>

        {/* Main Panel */}
        <div className="flex-1 p-8">
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
                  Comment Management
                </h1>
                <p className="text-slate-600 dark:text-slate-400">
                  Monitor and respond to Facebook comments across all connected pages
                </p>
              </div>
              
              {/* Page Selector */}
              <div className="relative">
                <button onClick={() => setIsPageSelectorOpen(!isPageSelectorOpen)} className="flex items-center space-x-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 hover:shadow-md transition-all duration-200">
                  <Facebook className="w-5 h-5 text-blue-600" />
                  <div className="text-left">
                    <p className="font-semibold text-slate-900 dark:text-white">{selectedPage.name}</p>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 rounded-full bg-green-500"></div>
                      <span className="text-xs font-medium text-green-600 dark:text-green-400">Connected</span>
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
              }} className="absolute right-0 top-14 w-72 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-xl p-2 z-50">
                    {connectedPages.map(page => <button key={page.id} onClick={() => {
                  setSelectedPage(page);
                  setIsPageSelectorOpen(false);
                }} className="w-full flex items-center space-x-3 p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors duration-200 text-left">
                        <Facebook className="w-5 h-5 text-blue-600" />
                        <div className="flex-1">
                          <p className="font-medium text-slate-900 dark:text-white">{page.name}</p>
                          <div className="flex items-center space-x-2">
                            <div className="w-2 h-2 rounded-full bg-green-500"></div>
                            <span className="text-xs text-green-600 dark:text-green-400">Connected</span>
                            <span className="text-xs text-slate-500">• {page.followers} followers</span>
                          </div>
                        </div>
                      </button>)}
                  </motion.div>}
              </div>
            </div>
          </div>

          {/* Filters Bar */}
          <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-6 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
              {/* Date Range */}
              <div className="relative">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Date Range</label>
                <select value={selectedDateRange} onChange={e => setSelectedDateRange(e.target.value)} className="w-full bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option>Today</option>
                  <option>Yesterday</option>
                  <option>Last 7 days</option>
                  <option>Last 30 days</option>
                  <option>Custom</option>
                </select>
              </div>

              {/* Sentiment Filter */}
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Sentiment</label>
                <select value={selectedSentiment} onChange={e => setSelectedSentiment(e.target.value)} className="w-full bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option>All</option>
                  <option>Positive</option>
                  <option>Neutral</option>
                  <option>Negative</option>
                </select>
              </div>

              {/* Status Filter */}
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Status</label>
                <select value={selectedStatus} onChange={e => setSelectedStatus(e.target.value)} className="w-full bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option>All</option>
                  <option>Responded</option>
                  <option>Pending</option>
                  <option>Escalated</option>
                </select>
              </div>

              {/* Search */}
              <div className="lg:col-span-2">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Search</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input type="text" placeholder="Search comments or commenter names..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="w-full bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg pl-10 pr-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                </div>
              </div>

              {/* Refresh */}
              <div className="flex flex-col justify-end">
                <button className="flex items-center justify-center space-x-2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors duration-200">
                  <RefreshCw className="w-4 h-4" />
                  <span className="hidden lg:inline">Refresh</span>
                </button>
                <span className="text-xs text-slate-500 mt-1">Updated 2m ago</span>
              </div>
            </div>
          </div>

          {/* Bulk Actions Toolbar */}
          {selectedComments.length > 0 && <motion.div initial={{
          opacity: 0,
          y: -10
        }} animate={{
          opacity: 1,
          y: 0
        }} className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-4 mb-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <input type="checkbox" checked={selectedComments.length === filteredComments.length} onChange={() => selectedComments.length === filteredComments.length ? clearSelection() : selectAllComments()} className="rounded border-slate-300 text-blue-600 focus:ring-blue-500" />
                    <span className="text-sm font-medium text-blue-700 dark:text-blue-300">
                      {selectedComments.length} selected
                    </span>
                  </div>
                  
                  <select className="bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-1 text-sm">
                    <option>Bulk Actions</option>
                    <option>Respond to All</option>
                    <option>Escalate All</option>
                    <option>Mark as Resolved</option>
                  </select>
                </div>
                
                <button onClick={clearSelection} className="text-sm text-slate-500 hover:text-slate-700 dark:hover:text-slate-300">
                  Clear Selection
                </button>
              </div>
            </motion.div>}

          {/* Comments Table */}
          <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden">
            <div className="p-6 border-b border-slate-200 dark:border-slate-700">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                  Recent Comments ({filteredComments.length})
                </h2>
                <button className="flex items-center space-x-2 text-sm text-slate-500 hover:text-slate-700 dark:hover:text-slate-300">
                  <Download className="w-4 h-4" />
                  <span>Export</span>
                </button>
              </div>
            </div>

            <div className="divide-y divide-slate-200 dark:divide-slate-700">
              {filteredComments.map((comment, index) => <motion.div key={comment.id} initial={{
              opacity: 0,
              y: 20
            }} animate={{
              opacity: 1,
              y: 0
            }} transition={{
              duration: 0.3,
              delay: index * 0.05
            }} className="p-6 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors duration-200">
                  <div className="flex items-start space-x-4">
                    {/* Selection Checkbox */}
                    <input type="checkbox" checked={selectedComments.includes(comment.id)} onChange={() => toggleCommentSelection(comment.id)} className="mt-1 rounded border-slate-300 text-blue-600 focus:ring-blue-500" />

                    {/* Post Thumbnail */}
                    <img src={comment.postThumbnail} alt="Post thumbnail" className="w-16 h-16 rounded-lg object-cover border border-slate-200 dark:border-slate-700" />

                    {/* Comment Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center text-white font-bold text-sm">
                            {comment.commenterAvatar}
                          </div>
                          <div>
                            <div className="flex items-center space-x-2">
                              <span className="font-semibold text-slate-900 dark:text-white">{comment.commenterName}</span>
                              <span className="text-sm text-slate-500">• {comment.followerCount} followers</span>
                            </div>
                            <span className="text-sm text-slate-500">{comment.timestamp}</span>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <div className={`px-2 py-1 rounded-full text-xs font-medium border ${getSentimentBadge(comment.sentiment)}`}>
                            {comment.sentiment}
                          </div>
                          <div className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusBadge(comment.status)}`}>
                            <div className="flex items-center space-x-1">
                              {getStatusIcon(comment.status)}
                              <span>{comment.status}</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Comment Text */}
                      <p className="text-slate-700 dark:text-slate-300 mb-3 leading-relaxed">
                        "{comment.commentText}"
                      </p>

                      {/* Bot Response */}
                      {comment.botResponse && <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-3 mb-3">
                          <div className="flex items-center space-x-2 mb-2">
                            <Bot className="w-4 h-4 text-blue-500" />
                            <span className="text-xs font-medium text-blue-600 dark:text-blue-400">AI Response</span>
                          </div>
                          <p className="text-sm text-slate-700 dark:text-slate-300">{comment.botResponse}</p>
                        </div>}

                      {/* Action Buttons */}
                      <div className="flex items-center space-x-3">
                        <button onClick={() => setShowDetailModal(comment.id)} className="flex items-center space-x-2 px-3 py-1.5 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 rounded-lg text-sm font-medium transition-colors duration-200">
                          <Eye className="w-4 h-4" />
                          <span>View Details</span>
                        </button>
                        
                        <button className="flex items-center space-x-2 px-3 py-1.5 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-sm font-medium transition-colors duration-200">
                          <Edit3 className="w-4 h-4" />
                          <span>Override Response</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>)}
            </div>

            {/* Pagination */}
            <div className="p-6 border-t border-slate-200 dark:border-slate-700">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500">Showing 1-5 of {commentsData.length} comments</span>
                <div className="flex items-center space-x-2">
                  <button className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button className="px-3 py-2 bg-blue-500 text-white rounded-lg text-sm font-medium">1</button>
                  <button className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 text-sm font-medium transition-colors">2</button>
                  <button className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Comment Detail Modal */}
      {showDetailModal && selectedComment && <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div initial={{
        opacity: 0,
        scale: 0.95
      }} animate={{
        opacity: 1,
        scale: 1
      }} className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-slate-200 dark:border-slate-700">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">Comment Details</h2>
              <button onClick={() => setShowDetailModal(null)} className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">
              <div className="grid lg:grid-cols-2 gap-8">
                {/* Left Column - Post Context */}
                <div>
                  <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Post Context</h3>
                  <div className="bg-slate-50 dark:bg-slate-700 rounded-xl p-4 mb-6">
                    <img src={selectedComment.postThumbnail} alt="Full post" className="w-full h-48 object-cover rounded-lg mb-4" />
                    <p className="text-slate-700 dark:text-slate-300">{selectedComment.postText}</p>
                  </div>

                  {/* Comment Thread */}
                  <h4 className="font-semibold text-slate-900 dark:text-white mb-4">Comment Thread</h4>
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3 p-4 bg-slate-50 dark:bg-slate-700 rounded-xl">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center text-white font-bold">
                        {selectedComment.commenterAvatar}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <span className="font-semibold text-slate-900 dark:text-white">{selectedComment.commenterName}</span>
                          <span className="text-sm text-slate-500">{selectedComment.timestamp}</span>
                        </div>
                        <p className="text-slate-700 dark:text-slate-300">"{selectedComment.commentText}"</p>
                      </div>
                    </div>

                    {selectedComment.botResponse && <div className="flex items-start space-x-3 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl ml-8">
                        <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                          <Bot className="w-4 h-4 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <span className="font-semibold text-blue-600 dark:text-blue-400">Sentimentor Bot</span>
                            <span className="text-sm text-slate-500">Auto-response</span>
                          </div>
                          <p className="text-slate-700 dark:text-slate-300">{selectedComment.botResponse}</p>
                        </div>
                      </div>}
                  </div>
                </div>

                {/* Right Column - Analysis & Actions */}
                <div>
                  {/* Sentiment Analysis */}
                  <h3 className="font-semibold text-slate-900 dark:text-white mb-4">AI Sentiment Analysis</h3>
                  <div className="bg-slate-50 dark:bg-slate-700 rounded-xl p-4 mb-6">
                    <div className="flex items-center justify-between mb-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getSentimentBadge(selectedComment.sentiment)}`}>
                        {selectedComment.sentiment}
                      </span>
                      <span className="text-sm text-slate-500">Confidence: 94%</span>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-600 dark:text-slate-400">Positive indicators</span>
                        <span className="font-medium">87%</span>
                      </div>
                      <div className="w-full bg-slate-200 dark:bg-slate-600 rounded-full h-2">
                        <div className="bg-green-500 h-2 rounded-full" style={{
                      width: '87%'
                    }}></div>
                      </div>
                    </div>
                  </div>

                  {/* Response Management */}
                  <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Response Management</h3>
                  <div className="space-y-4">
                    {selectedComment.botResponse ? <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-4">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-sm font-medium text-blue-600 dark:text-blue-400">Generated Response</span>
                          <button onClick={() => setEditingResponse(editingResponse === selectedComment.id ? null : selectedComment.id)} className="text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300">
                            {editingResponse === selectedComment.id ? 'Cancel' : 'Edit'}
                          </button>
                        </div>
                        
                        {editingResponse === selectedComment.id ? <div className="space-y-3">
                            <textarea value={customResponse || selectedComment.botResponse} onChange={e => setCustomResponse(e.target.value)} className="w-full bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg p-3 text-sm resize-none" rows={4} />
                            <div className="flex space-x-2">
                              <button className="flex items-center space-x-2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                                <Send className="w-4 h-4" />
                                <span>Update Response</span>
                              </button>
                              <button className="px-4 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                                Cancel
                              </button>
                            </div>
                          </div> : <p className="text-sm text-slate-700 dark:text-slate-300">{selectedComment.botResponse}</p>}
                      </div> : <div className="space-y-3">
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Custom Response</label>
                        <textarea placeholder="Write a custom response..." value={customResponse} onChange={e => setCustomResponse(e.target.value)} className="w-full bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg p-3 text-sm resize-none" rows={4} />
                        <div className="flex space-x-2">
                          <button className="flex items-center space-x-2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                            <Send className="w-4 h-4" />
                            <span>Send Response</span>
                          </button>
                          <button className="flex items-center space-x-2 bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                            <Flag className="w-4 h-4" />
                            <span>Escalate</span>
                          </button>
                        </div>
                      </div>}
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-6 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-700/50">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <button className="flex items-center space-x-2 text-sm text-slate-500 hover:text-slate-700 dark:hover:text-slate-300">
                    <ExternalLink className="w-4 h-4" />
                    <span>View on Facebook</span>
                  </button>
                  <button className="flex items-center space-x-2 text-sm text-slate-500 hover:text-slate-700 dark:hover:text-slate-300">
                    <Share2 className="w-4 h-4" />
                    <span>Share</span>
                  </button>
                </div>
                
                <button onClick={() => setShowDetailModal(null)} className="px-4 py-2 bg-slate-200 dark:bg-slate-600 hover:bg-slate-300 dark:hover:bg-slate-500 rounded-lg text-sm font-medium transition-colors">
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </div>}
    </div>;
}