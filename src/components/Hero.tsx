/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ShieldCheck, ArrowRight, Star, Calendar, Sparkles, MapPin, BadgeCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { COMPANY_CONTACT } from '../data';

export default function Hero() {

  const handleScrollToCalculator = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.querySelector('#calculator');
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section 
      id="hero-section"
      className="relative bg-gradient-to-br from-white to-slate-100 pt-10 pb-16 lg:pt-16 lg:pb-24 overflow-hidden"
    >
      {/* Decorative Blur Spheres */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100/60 rounded-full blur-3xl opacity-60 -z-10 translate-x-32 -translate-y-20" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-indigo-100/40 rounded-full blur-3xl opacity-40 -z-10 -translate-x-24" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Hero Context Text Column */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            
            {/* Highly Localized SEO Banner */}
            <motion.div 
              id="hero-seo-tag"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-50 border border-blue-100 rounded-full text-xs font-semibold text-blue-800"
            >
              <MapPin className="w-3.5 h-3.5 text-blue-600" />
              <span>Premier Cleaning Specialists in Jackson, MI & Surrounding Areas</span>
            </motion.div>

            {/* Main Hero Header */}
            <div className="space-y-4">
              <motion.h1 
                id="hero-heading"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-slate-900 tracking-tight leading-[1.08]"
              >
                Sparkling Results, <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                  Unmatched Convenience
                </span>
              </motion.h1>

              <motion.p 
                id="hero-subtext"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed"
              >
                Welcome to Summit Cleaning Services. We are Jackson County’s trusted choice for residential, short-term rental, and commercial cleaning, delivering dependable, high-quality care to your home or workspace.
              </motion.p>
            </div>

            {/* Direct Multi-CTA buttons */}
            <motion.div 
              id="hero-cta-buttons"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <a
                id="hero-primary-book-btn"
                href={COMPANY_CONTACT.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-slate-900 text-white hover:bg-slate-850 font-bold px-8 py-4 rounded-2xl shadow-xl shadow-slate-900/10 transition-all duration-300 transform hover:-translate-y-0.5"
              >
                <Calendar className="w-5 h-5 text-blue-405" />
                <span>Book Services Online</span>
              </a>

              <a
                id="hero-secondary-estimate-btn"
                href="#calculator"
                onClick={handleScrollToCalculator}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white text-slate-800 hover:text-blue-700 hover:bg-blue-50/30 font-bold px-8 py-4 rounded-2xl border-2 border-slate-200 shadow-sm transition-all duration-200"
              >
                <span>Instant Estimate</span>
                <ArrowRight className="w-4 h-4 text-blue-600" />
              </a>
            </motion.div>

            {/* Review Trust Badge inline */}
            <motion.div 
              id="hero-trust-stars"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-3 text-slate-700 text-sm font-medium border-t border-slate-100"
            >
              <a 
                href={COMPANY_CONTACT.socials.google}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 bg-yellow-50 hover:bg-yellow-100/60 px-3 py-1.5 rounded-xl border border-yellow-100 transition-all group cursor-pointer"
                title="Verify Our 4.9 Star Rating on Google My Business"
              >
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="font-bold text-slate-800 group-hover:text-amber-700 transition-colors">4.9 Star Google Rating</span>
              </a>
              <span className="text-slate-500 hidden sm:inline">|</span>
              <div className="flex items-center gap-1.5 text-slate-600">
                <span className="font-bold text-slate-905 border-b-2 border-blue-500 pb-0.5">100% Happy-Client Guarantee</span>
              </div>
            </motion.div>
          </div>

          {/* Interactive Feature Visual Card Column */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0">
            <motion.div
              id="hero-feature-panel"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
              className="relative mx-auto max-w-[420px] lg:max-w-none bg-slate-900 rounded-3xl p-8 shadow-2xl text-white overflow-hidden border border-slate-800"
            >
              {/* Pattern Background overlay */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-950/30 via-slate-900 to-slate-950 opacity-90 -z-10" />
              <div className="absolute -top-12 -left-12 w-48 h-48 bg-blue-500/10 rounded-full blur-2xl" />

              <div className="flex items-center justify-between border-b border-slate-800 pb-6 mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-blue-500/10 rounded-xl text-blue-405 border border-blue-500/20">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-lg">Summit Advantage</h3>
                    <p className="text-xs text-slate-400">Jackson, MI Professional Crew</p>
                  </div>
                </div>
                <span className="text-xs font-mono font-bold bg-blue-500/15 text-blue-400 px-3 py-1 rounded-full border border-blue-500/25">
                  LOCAL CARE
                </span>
              </div>

              {/* Unique selling points in clean cards */}
              <div className="space-y-4">
                {[
                  {
                    title: 'Fully Insured',
                    desc: 'Total peace of mind with our multi-million dollar comprehensive coverage policy.',
                    icon: ShieldCheck,
                    color: 'text-blue-400 bg-blue-500/10 border-blue-500/20'
                  },
                  {
                    title: 'Professional Cleaning Local Operators',
                    desc: 'Safe, vetted, and background-screened local operators you can trust.',
                    icon: BadgeCheck,
                    color: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20'
                  },
                  {
                    title: 'Flexible Scheduling',
                    desc: 'Reschedule or cancel easily with 24-hour notice before your visit.',
                    icon: Calendar,
                    color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20'
                  }
                ].map((item, idx) => (
                  <div 
                    key={item.title} 
                    id={`hero-advantage-card-${idx}`}
                    className="flex gap-4 p-4.5 bg-slate-950/60 rounded-2xl border border-slate-800 hover:border-slate-750 transition-colors"
                  >
                    <div className={`p-2 h-10 w-10 flex items-center justify-center rounded-xl border ${item.color} shrink-0`}>
                      <item.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-display font-semibold text-[15px] text-slate-100 flex items-center gap-1.5">
                        {item.title}
                      </h4>
                      <p className="text-xs text-slate-400 mt-1 font-light leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Dynamic trust counter banner */}
              <div className="mt-6 pt-5 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                <span>Coverage includes Jackson & more</span>
                <span className="font-semibold text-slate-200">Voted 5.0 on Google ★</span>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
