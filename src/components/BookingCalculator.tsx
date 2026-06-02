/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Sparkles, Calendar, ArrowRight, ShieldCheck, 
  CheckCircle, BadgeCheck, ExternalLink, Star, Award, Camera
} from 'lucide-react';
import { motion } from 'motion/react';
import { COMPANY_CONTACT } from '../data';

// Import local assets
const awardsBadgeImg = 'https://lh3.googleusercontent.com/d/1aXr07taSfemqsx1mz4Hk2bJVHPS8W-CE';
import jtvInterviewImg from '../assets/images/jtv_interview_show_1780017396959.png';
const imgBasic = 'https://lh3.googleusercontent.com/d/1NeGUls1yXkD7DOHg77vHSVaVcAYzxzoc';
const imgGutter = 'https://lh3.googleusercontent.com/d/1oTRYceHZd815C629gilcYSQGoI78svG-';
const imgWindow = 'https://lh3.googleusercontent.com/d/1xOeAPLBXFqvxQYCt9uU2RuI7Pl95U3Kf';
const imgCommercial = 'https://lh3.googleusercontent.com/d/1Uek37WxlbNGcaIMM3hYoLMqKD4rM1Xem';
const imgSoftWash = 'https://lh3.googleusercontent.com/d/1N7nxlsidm_dEstzz-Pa9e2qglEJ2iF8e';

export default function BookingCalculator() {
  return (
    <section 
      id="calculator"
      className="py-16 lg:py-24 bg-slate-900 text-white relative overflow-hidden"
    >
      {/* Dynamic Background Accents */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-3xl opacity-50 -z-10 translate-x-12 -translate-y-12" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-3xl opacity-40 -z-10 -translate-x-12 translate-y-12" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading with 2025 Award Spotlight */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="inline-flex items-center gap-1.5 text-xs font-mono tracking-widest text-[#eab308] font-bold uppercase py-1.5 px-3 bg-yellow-500/10 rounded-full border border-yellow-500/20 shadow-sm">
            <Award className="w-3.5 h-3.5" /> Award-Winning Local Cleaning Care
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-slate-50 tracking-tight leading-tight">
            Jackson County's Best Home Cleaning Service
          </h2>
          <p className="text-sm sm:text-base text-slate-400 font-light leading-relaxed">
            Proud recipient of the 2025 Quality Business Award with an overall satisfaction rating over 95%. Watch our featured broadcast interview or secure your booking slot below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Column 1: Award Certificate & Embedded Interview (lg:col-span-7) */}
          <div className="lg:col-span-7 space-y-10">
            
            {/* The Proudly Displayed Award Certificate Card */}
            <div id="proud-certificate-card" className="relative group rounded-3xl overflow-hidden border border-amber-500/30 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 p-6 sm:p-10 shadow-2xl transition-all duration-300">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-500/5 via-transparent to-transparent -z-10" />
              
              <div className="flex flex-col md:flex-row items-center gap-8 lg:gap-10">
                {/* Immersive Giant Certificate Frame */}
                <div className="w-full md:w-[52%] aspect-[1.35/1] rounded-2xl overflow-hidden border border-amber-500/25 bg-white p-2 shrink-0 shadow-lg shadow-amber-500/10 flex items-center justify-center relative hover:scale-[1.02] transition-transform duration-300">
                  <img 
                    src={awardsBadgeImg} 
                    alt="Quality Business Awards 2025 Certificate" 
                    className="w-full h-full object-contain rounded-xl"
                    referrerPolicy="no-referrer"
                  />
                  {/* Glowing frame overlay */}
                  <div className="absolute inset-0 rounded-2xl border border-dashed border-amber-400/20 pointer-events-none" />
                </div>

                {/* Awarding Text Summary */}
                <div className="space-y-4 flex-1 text-center md:text-left">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold text-amber-400 bg-amber-500/10 py-1 px-2.5 rounded-md border border-amber-500/20 tracking-wider">
                    <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                    Jackson County's Best Home Cleaning
                  </span>
                  <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-100 leading-tight">
                    2025 Certified Quality Business Award
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-light">
                    Summit Cleaning Services is proud to display our official 2025 Quality Business Award. Maintaining an exceptional overall satisfaction rating over 95%, we are recognized for superior consistency, vetted safety compliance, and friendly customer care across Jackson, Michigan.
                  </p>
                  <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-xs font-mono font-bold text-slate-300/80 pt-1">
                    <span className="flex items-center gap-1.5">
                      <BadgeCheck className="w-4 h-4 text-amber-500" /> Voted #1 Cleaning Crew
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Embedded Live Talk-Show Interview Video */}
            <div id="jtv-video-container" className="space-y-4">
              <div className="flex items-center gap-2 border-b border-slate-800 pb-3 mb-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
                <h3 className="font-display font-bold text-lg text-slate-100">Featured On-Air Broadcast Interview</h3>
                <span className="text-xs text-slate-500 ml-auto font-mono">Bart Hawley Show</span>
              </div>

              <div id="jtv-video-wrapper" className="relative group rounded-3xl overflow-hidden border border-slate-800 bg-slate-950 shadow-2xl transition-all duration-300">
                <div className="aspect-video w-full">
                  <iframe
                    id="jtv-interview-video"
                    src="https://www.youtube.com/embed/fAm_DYjrfn0"
                    title="Summit Cleaning Services JTV Interview on the Bart Hawley Show"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="w-full h-full border-0"
                  />
                </div>
                <div className="p-5.5 bg-slate-950/85 border-t border-slate-900 group-hover:bg-slate-950 transition-colors duration-300">
                  <h4 className="font-display font-semibold text-sm text-slate-200">
                    Summit Cleaning Sharing Core Values
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed font-light mt-1.5">
                    Founder Carver Thomas joined JTV’s flagship program live on-air inside the local media studio. Watch the full interview to learn about our high standards of safety, vetting protocols, premium specialized gear, and how we support families across Jackson, Michigan!
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* Column 2: Booking Portal CTA (lg:col-span-5) */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* The Direct Booking Guide Panel */}
            <div id="quick-booking-panel" className="bg-slate-950 border border-slate-800 hover:border-blue-500/30 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl relative transition-all duration-300">
              <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-full blur-xl -z-10" />
              
              <div className="space-y-2">
                <h3 className="font-display font-bold text-xl text-slate-100 flex items-center gap-2">
                  Skip the Estimations
                </h3>
                <p className="text-xs text-slate-400 font-light">
                  No telephone tag or complex calculations. Our real-time BookingKoala scheduling system handles variables instantly and shows transparent pricing!
                </p>
              </div>

              {/* Step Process Presentation */}
              <div id="booking-steps-list" className="space-y-4 pt-2">
                {[
                  {
                    step: '1',
                    title: 'Go to Our Portal',
                    desc: 'Forward instantly to our live BookingKoala scheduler page.',
                  },
                  {
                    step: '2',
                    title: 'Enter Home Specs',
                    desc: 'Select your bedrooms, bathrooms, category, and custom add-ons.',
                  },
                  {
                    step: '3',
                    title: 'Secure Your Live Slot',
                    desc: 'Pick your preferred date and time from our live dispatcher availability.',
                  }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4.5 p-3.5 bg-slate-900/60 rounded-2xl border border-slate-800 hover:border-slate-750 transition-colors">
                    <div className="w-8 h-8 rounded-full bg-blue-600/10 text-blue-400 font-mono font-extrabold text-[13px] flex items-center justify-center shrink-0 border border-blue-500/25">
                      {item.step}
                    </div>
                    <div className="space-y-1.5">
                      <h4 className="font-display font-semibold text-sm text-slate-205">{item.title}</h4>
                      <p className="text-[11px] text-slate-405 leading-relaxed font-light">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Giant Redirection CTA Button */}
              <div className="pt-4">
                <a
                  id="direct-booking-koala-cta"
                  href={COMPANY_CONTACT.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-blue-600 text-white font-bold px-6 py-4.5 rounded-2xl shadow-lg shadow-blue-600/25 hover:bg-blue-700 transition-all duration-300 transform hover:-translate-y-0.5"
                >
                  <Calendar className="w-5 h-5 text-current shrink-0" />
                  <span>Forward to Live Booking Portal</span>
                  <ArrowRight className="w-4 h-4 text-current shrink-0" />
                </a>
                <span className="block text-center text-[10px] text-slate-500 font-mono mt-3">
                  System open 24/7 • Safe, encrypted checkout
                </span>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
