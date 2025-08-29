"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Header } from './Header';
import { HeroSection } from './HeroSection';
import { HowItWorksSection } from './HowItWorksSection';
import { DashboardPreviewSection } from './DashboardPreviewSection';
import { MessageSquare, Users, TrendingUp, Shield, Star, Facebook, Twitter, Linkedin, Mail, ArrowRight, Sparkles, CheckCircle, Zap } from 'lucide-react';
const benefitsData = [{
  id: 'sentiment-analysis',
  icon: TrendingUp,
  title: 'Real-time Sentiment Analysis',
  description: 'Monitor customer emotions across all social platforms with AI-powered sentiment detection that identifies positive, negative, and neutral interactions instantly.',
  gradient: 'from-emerald-500 to-green-600',
  bgGradient: 'from-emerald-50 to-green-50 dark:from-emerald-900/20 dark:to-green-900/20'
}, {
  id: 'automated-responses',
  icon: MessageSquare,
  title: 'Smart Automated Responses',
  description: 'Deploy intelligent chatbots that handle routine inquiries while maintaining your brand voice, freeing up your team for complex customer interactions.',
  gradient: 'from-blue-500 to-indigo-600',
  bgGradient: 'from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20'
}, {
  id: 'issue-escalation',
  icon: Shield,
  title: 'Priority Issue Escalation',
  description: 'Automatically flag and escalate critical issues to your support team before they become major problems, ensuring rapid resolution.',
  gradient: 'from-rose-500 to-red-600',
  bgGradient: 'from-rose-50 to-red-50 dark:from-rose-900/20 dark:to-red-900/20'
}, {
  id: 'lead-capture',
  icon: Users,
  title: 'Advanced Lead Capture',
  description: 'Convert social interactions into qualified leads with intelligent conversation flows that guide prospects through your sales funnel.',
  gradient: 'from-violet-500 to-purple-600',
  bgGradient: 'from-violet-50 to-purple-50 dark:from-violet-900/20 dark:to-purple-900/20'
}] as any[];
const testimonialsData = [{
  id: 'testimonial-1',
  quote: 'Sentimentor transformed our social media management. We reduced response time by 80% and increased customer satisfaction significantly.',
  author: 'Sarah Chen',
  company: 'TechFlow Solutions',
  rating: 5,
  avatar: 'SC',
  role: 'Head of Marketing'
}, {
  id: 'testimonial-2',
  quote: 'The sentiment analysis feature helped us identify potential issues before they escalated. Our brand reputation has never been stronger.',
  author: 'Marcus Rodriguez',
  company: 'Global Retail Corp',
  rating: 5,
  avatar: 'MR',
  role: 'Customer Success Director'
}, {
  id: 'testimonial-3',
  quote: 'Implementation was seamless and the ROI was immediate. Sentimentor is now essential to our customer engagement strategy.',
  author: 'Emily Watson',
  company: 'StartupHub',
  rating: 5,
  avatar: 'EW',
  role: 'CEO & Founder'
}] as any[];
const footerLinks = [{
  id: 'product',
  title: 'Product',
  href: '#product'
}, {
  id: 'features',
  title: 'Features',
  href: '#features'
}, {
  id: 'pricing',
  title: 'Pricing',
  href: '#pricing'
}, {
  id: 'support',
  title: 'Support',
  href: '#support'
}] as any[];
const socialLinks = [{
  id: 'facebook',
  icon: Facebook,
  href: '#facebook',
  label: 'Facebook'
}, {
  id: 'twitter',
  icon: Twitter,
  href: '#twitter',
  label: 'Twitter'
}, {
  id: 'linkedin',
  icon: Linkedin,
  href: '#linkedin',
  label: 'LinkedIn'
}] as any[];
export const SentimentorLandingPage = () => {
  return <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-white">
      <Header />
      <HeroSection />
      <HowItWorksSection />
      
      {/* Benefits Section */}
      <section className="relative py-32 px-6 lg:px-8 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-violet-50/30 via-white to-purple-50/50 dark:from-slate-950 dark:via-violet-950/10 dark:to-purple-950/20" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-gradient-to-br from-purple-400/5 to-violet-600/5 rounded-full blur-3xl" />
        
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
              <Zap className="w-4 h-4" />
              <span>Powerful Features</span>
            </motion.div>
            
            <h2 className="text-5xl lg:text-6xl font-bold mb-8 leading-tight">
              <span className="block text-slate-900 dark:text-white">Why Choose</span>
              <span className="block bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
                Sentimentor?
              </span>
            </h2>
            <p className="text-xl lg:text-2xl text-slate-600 dark:text-slate-300 max-w-4xl mx-auto leading-relaxed font-light">
              <span>Powerful features designed to transform your social media management and customer engagement strategy with cutting-edge AI technology.</span>
            </p>
          </motion.div>
          
          <div className="grid lg:grid-cols-2 gap-10">
            {benefitsData.map((benefit, index) => <motion.div key={benefit.id} initial={{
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
          }} className={`${benefit.bgGradient} border border-slate-200/50 dark:border-slate-700/50 rounded-3xl p-8 lg:p-10 hover:shadow-2xl hover:shadow-slate-900/5 dark:hover:shadow-slate-900/20 transition-all duration-500 group hover:scale-105 backdrop-blur-sm`}>
                <div className="flex items-start space-x-6">
                  <motion.div whileHover={{
                scale: 1.1,
                rotate: 5
              }} transition={{
                duration: 0.3
              }} className={`w-16 h-16 bg-gradient-to-br ${benefit.gradient} rounded-2xl flex items-center justify-center shadow-xl shadow-slate-900/10 group-hover:shadow-2xl`}>
                    <benefit.icon className="w-8 h-8 text-white" />
                  </motion.div>
                  <div className="flex-1">
                    <h3 className="text-2xl lg:text-3xl font-bold text-slate-900 dark:text-white mb-4 leading-tight">
                      <span>
                        {benefit.title}
                      </span>
                    </h3>
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-lg">
                      <span>
                        {benefit.description}
                      </span>
                    </p>
                  </div>
                </div>
              </motion.div>)}
          </div>
        </div>
      </section>

      <DashboardPreviewSection />

      {/* Testimonials Section */}
      <section className="relative py-32 px-6 lg:px-8 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50/50 via-white to-indigo-50/30 dark:from-slate-900 dark:via-slate-800 dark:to-indigo-950/20" />
        <div className="absolute top-1/3 right-1/3 w-72 h-72 bg-gradient-to-br from-indigo-400/5 to-blue-600/5 rounded-full blur-3xl" />
        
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
              <Star className="w-4 h-4" />
              <span>Customer Success Stories</span>
            </motion.div>
            
            <h2 className="text-5xl lg:text-6xl font-bold mb-8 leading-tight">
              <span className="block text-slate-900 dark:text-white">Trusted by</span>
              <span className="block bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-600 bg-clip-text text-transparent">
                Industry Leaders
              </span>
            </h2>
            <p className="text-xl lg:text-2xl text-slate-600 dark:text-slate-300 max-w-4xl mx-auto leading-relaxed font-light">
              <span>See how companies are transforming their social media strategy with Sentimentor and achieving remarkable results.</span>
            </p>
          </motion.div>
          
          <div className="grid lg:grid-cols-3 gap-8">
            {testimonialsData.map((testimonial, index) => <motion.div key={testimonial.id} initial={{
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
          }} className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl border border-slate-200/50 dark:border-slate-700/50 rounded-3xl p-8 lg:p-10 hover:shadow-2xl hover:shadow-slate-900/5 dark:hover:shadow-slate-900/20 transition-all duration-500 group hover:scale-105">
                <div className="flex mb-6">
                  {Array.from({
                length: testimonial.rating
              }).map((_, i) => <motion.div key={i} initial={{
                scale: 0,
                rotate: -180
              }} whileInView={{
                scale: 1,
                rotate: 0
              }} viewport={{
                once: true
              }} transition={{
                duration: 0.5,
                delay: 0.5 + i * 0.1,
                type: "spring",
                bounce: 0.4
              }}>
                      <Star className="w-5 h-5 text-amber-400 fill-current" />
                    </motion.div>)}
                </div>
                
                <blockquote className="text-xl leading-relaxed text-slate-700 dark:text-slate-300 mb-8 font-medium">
                  <span>
                    "{testimonial.quote}"
                  </span>
                </blockquote>
                
                <div className="flex items-center space-x-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-violet-500 to-purple-600 rounded-2xl flex items-center justify-center text-white font-bold text-lg shadow-lg">
                    <span>
                      {testimonial.avatar}
                    </span>
                  </div>
                  <div>
                    <div className="font-bold text-slate-900 dark:text-white text-lg">
                      <span>
                        {testimonial.author}
                      </span>
                    </div>
                    <div className="text-slate-600 dark:text-slate-400 font-medium">
                      <span>
                        {testimonial.role}
                      </span>
                    </div>
                    <div className="text-slate-500 dark:text-slate-500">
                      <span>
                        {testimonial.company}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>)}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative bg-slate-900 dark:bg-slate-950 text-white py-20 px-6 lg:px-8 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-violet-950/20 to-purple-950/30" />
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-gradient-to-br from-violet-600/10 to-purple-600/10 rounded-full blur-3xl" />
        
        <div className="relative max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-4 gap-12 mb-16">
            <div className="lg:col-span-2">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-violet-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <MessageSquare className="w-6 h-6 text-white" />
                </div>
                <span className="text-3xl font-bold">Sentimentor</span>
              </div>
              
              <p className="text-slate-300 mb-8 max-w-md text-lg leading-relaxed">
                <span>Transform your social media management with AI-powered sentiment analysis and automated customer engagement that drives real results.</span>
              </p>
              
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => <motion.a key={social.id} href={social.href} initial={{
                scale: 0
              }} whileInView={{
                scale: 1
              }} viewport={{
                once: true
              }} transition={{
                duration: 0.5,
                delay: index * 0.1,
                type: "spring",
                bounce: 0.4
              }} whileHover={{
                scale: 1.1,
                y: -2
              }} aria-label={social.label} className="w-12 h-12 bg-slate-800 hover:bg-gradient-to-br hover:from-violet-600 hover:to-purple-600 rounded-2xl flex items-center justify-center transition-all duration-300 shadow-lg hover:shadow-xl">
                    <social.icon className="w-5 h-5 text-slate-300 hover:text-white transition-colors duration-300" />
                  </motion.a>)}
              </div>
            </div>
            
            <div>
              <h4 className="text-xl font-bold mb-6 text-white">
                <span>Product</span>
              </h4>
              <ul className="space-y-4">
                {footerLinks.map((link, index) => <motion.li key={link.id} initial={{
                opacity: 0,
                x: -20
              }} whileInView={{
                opacity: 1,
                x: 0
              }} viewport={{
                once: true
              }} transition={{
                duration: 0.5,
                delay: index * 0.1
              }}>
                    <a href={link.href} className="text-slate-300 hover:text-white transition-colors duration-300 font-medium text-lg hover:translate-x-1 inline-block transition-transform">
                      <span>
                        {link.title}
                      </span>
                    </a>
                  </motion.li>)}
              </ul>
            </div>
            
            <div>
              <h4 className="text-xl font-bold mb-6 text-white">
                <span>Contact</span>
              </h4>
              <div className="space-y-6">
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
                delay: 0.3
              }} className="flex items-center space-x-3 text-slate-300 hover:text-white transition-colors duration-300 group">
                  <div className="w-10 h-10 bg-slate-800 group-hover:bg-gradient-to-br group-hover:from-violet-600 group-hover:to-purple-600 rounded-xl flex items-center justify-center transition-all duration-300">
                    <Mail className="w-5 h-5" />
                  </div>
                  <span className="font-medium text-lg">hello@sentimentor.com</span>
                </motion.div>
                
                <motion.button initial={{
                opacity: 0,
                y: 20
              }} whileInView={{
                opacity: 1,
                y: 0
              }} viewport={{
                once: true
              }} transition={{
                duration: 0.6,
                delay: 0.4
              }} className="w-full bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white px-6 py-4 rounded-2xl transition-all duration-300 font-semibold text-lg shadow-lg hover:shadow-xl hover:scale-105 flex items-center justify-center space-x-2">
                  <span>Get Started Today</span>
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
              </div>
            </div>
          </div>
          
          <div className="border-t border-slate-700/50 pt-12 text-center">
            <motion.p initial={{
            opacity: 0
          }} whileInView={{
            opacity: 1
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.6,
            delay: 0.5
          }} className="text-slate-400 text-lg">
              <span>© 2024 Sentimentor. All rights reserved. Built with ❤️ for better social media management.</span>
            </motion.p>
          </div>
        </div>
      </footer>
    </div>;
};