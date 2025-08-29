"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Brain, Zap, Target, ArrowRight, Sparkles } from 'lucide-react';
const stepsData = [{
  id: 'connect',
  step: '01',
  icon: MessageSquare,
  title: 'Connect Your Platforms',
  description: 'Seamlessly integrate all your social media accounts including Facebook, Twitter, Instagram, LinkedIn, and more in just a few clicks.',
  color: 'text-blue-500',
  bgColor: 'bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20',
  borderColor: 'border-blue-200/50 dark:border-blue-800/50',
  iconBg: 'bg-gradient-to-br from-blue-500 to-indigo-600'
}, {
  id: 'analyze',
  step: '02',
  icon: Brain,
  title: 'AI Analyzes Sentiment',
  description: 'Our advanced AI engine processes every mention, comment, and message to understand customer emotions and intent in real-time.',
  color: 'text-purple-500',
  bgColor: 'bg-gradient-to-br from-purple-50 to-violet-50 dark:from-purple-900/20 dark:to-violet-900/20',
  borderColor: 'border-purple-200/50 dark:border-purple-800/50',
  iconBg: 'bg-gradient-to-br from-purple-500 to-violet-600'
}, {
  id: 'automate',
  step: '03',
  icon: Zap,
  title: 'Smart Automation',
  description: 'Automatically respond to routine inquiries, escalate urgent issues, and engage with positive feedback using your brand voice.',
  color: 'text-amber-500',
  bgColor: 'bg-gradient-to-br from-amber-50 to-yellow-50 dark:from-amber-900/20 dark:to-yellow-900/20',
  borderColor: 'border-amber-200/50 dark:border-amber-800/50',
  iconBg: 'bg-gradient-to-br from-amber-500 to-yellow-600'
}, {
  id: 'optimize',
  step: '04',
  icon: Target,
  title: 'Optimize & Convert',
  description: 'Turn interactions into opportunities with intelligent lead capture and detailed analytics to continuously improve your strategy.',
  color: 'text-emerald-500',
  bgColor: 'bg-gradient-to-br from-emerald-50 to-green-50 dark:from-emerald-900/20 dark:to-green-900/20',
  borderColor: 'border-emerald-200/50 dark:border-emerald-800/50',
  iconBg: 'bg-gradient-to-br from-emerald-500 to-green-600'
}] as any[];
export const HowItWorksSection = () => {
  return <section id="how-it-works" className="relative py-32 px-6 lg:px-8 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50/50 via-white to-violet-50/30 dark:from-slate-900 dark:via-slate-800 dark:to-violet-950/20" />
      <div className="absolute top-1/4 right-1/4 w-72 h-72 bg-gradient-to-br from-violet-400/5 to-purple-600/5 rounded-full blur-3xl" />
      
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
        }} className="inline-flex items-center space-x-2 bg-gradient-to-r from-violet-100 to-purple-100 dark:from-violet-900/30 dark:to-purple-900/30 text-violet-700 dark:text-violet-300 px-6 py-3 rounded-full text-sm font-semibold border border-violet-200/50 dark:border-violet-800/50 mb-8">
            <Sparkles className="w-4 h-4" />
            <span>Simple 4-Step Process</span>
          </motion.div>
          
          <h2 className="text-5xl lg:text-6xl font-bold mb-8 leading-tight">
            <span className="block text-slate-900 dark:text-white">How</span>
            <span className="block bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
              Sentimentor Works
            </span>
          </h2>
          <p className="text-xl lg:text-2xl text-slate-600 dark:text-slate-300 max-w-4xl mx-auto leading-relaxed font-light">
            <span>Get started in minutes with our intuitive process. No technical expertise required – just connect and watch the magic happen.</span>
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 xl:grid-cols-4 gap-8 lg:gap-6">
          {stepsData.map((step, index) => <motion.div key={step.id} initial={{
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
        }} className="relative group">
              <div className={`${step.bgColor} border ${step.borderColor} rounded-3xl p-8 lg:p-10 hover:shadow-2xl hover:shadow-slate-900/5 dark:hover:shadow-slate-900/20 transition-all duration-500 h-full group-hover:scale-105 backdrop-blur-sm`}>
                {/* Step Number & Icon */}
                <div className="flex items-center justify-between mb-8">
                  <motion.div whileHover={{
                scale: 1.1
              }} className="relative">
                    <div className="text-6xl font-black text-slate-200/50 dark:text-slate-700/50 absolute -top-2 -left-1">
                      <span>
                        {step.step}
                      </span>
                    </div>
                    <div className={`relative z-10 w-16 h-16 ${step.iconBg} rounded-2xl flex items-center justify-center shadow-xl shadow-slate-900/10 group-hover:shadow-2xl transition-all duration-300`}>
                      <step.icon className="w-8 h-8 text-white" />
                    </div>
                  </motion.div>
                </div>

                {/* Content */}
                <div className="space-y-6">
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white leading-tight">
                    <span>
                      {step.title}
                    </span>
                  </h3>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-lg">
                    <span>
                      {step.description}
                    </span>
                  </p>
                </div>

                {/* Connection Line for Desktop */}
                {index < stepsData.length - 1 && <div className="hidden xl:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-20">
                    <motion.div initial={{
                scale: 0
              }} whileInView={{
                scale: 1
              }} viewport={{
                once: true
              }} transition={{
                duration: 0.5,
                delay: index * 0.2 + 0.5
              }} className="w-8 h-8 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-full flex items-center justify-center shadow-lg">
                      <ArrowRight className="w-4 h-4 text-slate-400" />
                    </motion.div>
                  </div>}
              </div>
            </motion.div>)}
        </div>

        {/* Call to Action */}
        <motion.div initial={{
        opacity: 0,
        y: 30
      }} whileInView={{
        opacity: 1,
        y: 0
      }} viewport={{
        once: true
      }} transition={{
        duration: 0.8,
        delay: 0.6
      }} className="text-center mt-20">
          <button className="group relative overflow-hidden bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 hover:from-violet-700 hover:via-purple-700 hover:to-indigo-700 text-white px-12 py-6 rounded-2xl transition-all duration-300 font-semibold text-xl shadow-xl shadow-violet-500/25 hover:shadow-2xl hover:shadow-violet-500/30 hover:scale-105">
            <span className="relative z-10 flex items-center space-x-3">
              <span>Start Your Free Trial</span>
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform duration-300" />
            </span>
            <motion.div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent" initial={{
            x: "-100%"
          }} whileHover={{
            x: "100%"
          }} transition={{
            duration: 0.6
          }} />
          </button>
          
          <motion.p initial={{
          opacity: 0
        }} whileInView={{
          opacity: 1
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.6,
          delay: 0.8
        }} className="text-slate-500 dark:text-slate-400 mt-6 text-lg">
            <span>No credit card required • 3-day free trial • Cancel anytime</span>
          </motion.p>
        </motion.div>
      </div>
    </section>;
};