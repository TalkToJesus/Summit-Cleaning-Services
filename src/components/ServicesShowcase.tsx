/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Sparkles, ShieldCheck, KeyRound, Home, LayoutGrid, Droplets, Wind, Briefcase,
  CheckCircle2, ArrowRight, X, ListTodo, Info, Phone, BadgeCheck, FileCheck2
} from 'lucide-react';
import { SERVICES, COMPANY_CONTACT } from '../data';
import { CleaningService, ServiceCategory } from '../types';
import { DETAILED_SCOPES_DATA, DetailedServiceScope, ChecklistGroup } from '../scopeData';

// Import our custom generated images representing user photos
const imgBasic = 'https://lh3.googleusercontent.com/d/1NeGUls1yXkD7DOHg77vHSVaVcAYzxzoc';
const imgDeep = 'https://lh3.googleusercontent.com/d/1gkIkFpOW5jkCcFTbxXpZvVJzrk4de5Ix';
const imgGutter = 'https://lh3.googleusercontent.com/d/1oTRYceHZd815C629gilcYSQGoI78svG-';
const imgWindow = 'https://lh3.googleusercontent.com/d/1xOeAPLBXFqvxQYCt9uU2RuI7Pl95U3Kf';
const imgCommercial = 'https://lh3.googleusercontent.com/d/1Uek37WxlbNGcaIMM3hYoLMqKD4rM1Xem';
const imgMoveInOut = 'https://lh3.googleusercontent.com/d/1H4uKdqwLVM5verS1Gr3YSd5Ex93JNEzo';
const imgRental = 'https://lh3.googleusercontent.com/d/1R6X-vW00iLHgFYA8e9Lm_LWk1wnQNO1R';
const imgDryerVent = 'https://lh3.googleusercontent.com/d/1FzvmmoKIo2YdKpuaWimbDKy0Ao4z-8LJ';
const imgSoftWash = 'https://lh3.googleusercontent.com/d/1N7nxlsidm_dEstzz-Pa9e2qglEJ2iF8e';

interface ServicesShowcaseProps {
  onSelectService: (serviceId: string) => void;
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Sparkles,
  ShieldCheck,
  KeyRound,
  Home,
  LayoutGrid,
  Droplets,
  Wind,
  Briefcase
};

// Map each service package ID to its actual elegant photo (utilizes custom generated local images)
const serviceImages: Record<string, string> = {
  basic: imgBasic, // Actual beautiful residential clean
  deep: imgDeep, // Actual deep cleaning photo
  rental: imgRental, // Actual turnover clean
  moveinout: imgMoveInOut, // Actual move-in/out clean
  window: imgWindow, // Custom window clean high-reach pole photo
  gutter: imgGutter, // Custom gutter before-and-after photo
  dryervent: imgDryerVent, // Actual utility dryer vent cleaning photo
  commercial: imgCommercial, // Custom commercial cleaning thumbs-up photo
  softwash: imgSoftWash // Custom soft washing photo
};

export default function ServicesShowcase({ onSelectService }: ServicesShowcaseProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');
  const [selectedScopeId, setSelectedScopeId] = useState<string | null>(null);

  const categoriesSet: { type: ServiceCategory; label: string }[] = [
    { type: 'all', label: 'All Services' },
    { type: 'residential', label: 'Residential Care' },
    { type: 'commercial', label: 'Commercial' },
    { type: 'exterior', label: 'Exterior & Utility' }
  ];

  const filteredServices = SERVICES.filter(
    (s) => activeCategory === 'all' || s.category === activeCategory
  );

  const activeScope = DETAILED_SCOPES_DATA.find(s => s.id === selectedScopeId);

  return (
    <section 
      id="services"
      className="py-16 lg:py-24 bg-slate-50/40 border-b border-slate-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Head Block headings */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-4 max-w-2xl">
            <span className="text-xs font-mono tracking-widest text-blue-600 font-bold uppercase py-1 px-2.5 bg-blue-50 rounded-full">
              Jackson's Trusted Full-Service Experts
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight leading-none">
              Services Tailored to Your Standards
            </h2>
            <p className="text-sm sm:text-base text-slate-500 max-w-xl">
              From residential deep cleans to short-term rental turnovers and specialized soft washing, we deliver excellent results inside and out.
            </p>
          </div>

          {/* Filter Navigation Tabs */}
          <div id="service-tabs" className="flex flex-wrap gap-2 pt-2 md:pt-0">
            {categoriesSet.map((cat) => (
              <button
                key={cat.type}
                id={`tab-service-${cat.type}`}
                onClick={() => setActiveCategory(cat.type)}
                className={`px-4.5 py-2.5 rounded-xl font-semibold text-xs transition-all cursor-pointer ${
                  activeCategory === cat.type
                    ? 'bg-slate-900 text-white shadow-md shadow-slate-900/10'
                    : 'bg-white border border-slate-200 text-slate-600 hover:border-slate-350 hover:text-slate-900'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Services Showcase Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((serv) => {
            const IconComp = iconMap[serv.iconName] || Sparkles;
            const ratesText = serv.baseRate > 0 ? `$${serv.baseRate}` : 'Quote';

            return (
              <div 
                key={serv.id}
                id={`service-card-${serv.id}`}
                className="bg-white rounded-3xl border border-slate-200 hover:border-blue-300 shadow-sm hover:shadow-lg hover:shadow-blue-605/[0.03] flex flex-col justify-between transition-all duration-300 transform hover:-translate-y-1 relative group overflow-hidden"
              >
                {/* Visual Top Highlight Line */}
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity z-10" />
                
                {/* Visual Image Banner containing real photo context */}
                <div className="w-full h-48 overflow-hidden relative bg-slate-100 shrink-0">
                  <img 
                    src={serviceImages[serv.id] || "https://picsum.photos/seed/" + serv.id + "/400/220"} 
                    alt={serv.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  {/* Category overlay badge */}
                  <span className="absolute top-3 right-3 text-[9px] font-mono font-bold tracking-wider text-slate-900 bg-white/95 backdrop-blur-xs px-2.5 py-1 rounded-md uppercase border border-slate-200 shadow-sm leading-none">
                    {serv.category}
                  </span>
                </div>

                <div className="p-6 sm:p-7 space-y-5 flex-grow flex flex-col justify-between">
                  <div className="space-y-4">
                    {/* Icon and title row */}
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl group-hover:bg-slate-900 group-hover:text-blue-400 transition-colors shrink-0">
                        <IconComp className="w-5.5 h-5.5" />
                      </div>
                      <h3 className="font-display font-black text-lg leading-snug text-slate-900 group-hover:text-blue-900 transition-colors">
                        {serv.name}
                      </h3>
                    </div>

                    <p className="text-xs sm:text-[13px] text-slate-550 leading-relaxed font-light">
                      {serv.description}
                    </p>

                    {/* Scope list highlights */}
                    <div className="space-y-2.5 pt-4 border-t border-slate-100">
                      <div className="flex items-center justify-between">
                        <span className="block text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">
                          Primary Inclusions:
                        </span>
                        
                        {/* Scope details button toggle */}
                        <button
                          type="button"
                          id={`btn-scope-details-${serv.id}`}
                          onClick={() => {
                            setSelectedScopeId(serv.id);
                            onSelectService(serv.id);
                          }}
                          className="text-[11px] font-semibold text-blue-600 hover:text-blue-850 hover:underline flex items-center gap-1 cursor-pointer transition-colors"
                        >
                          <ListTodo className="w-3.5 h-3.5" />
                          <span>Detailed Scope</span>
                        </button>
                      </div>

                      <ul className="space-y-2">
                        {serv.benefits.slice(0, 3).map((benefit, bIdx) => (
                          <li 
                            key={bIdx} 
                            id={`benefit-line-${serv.id}-${bIdx}`}
                            className="flex items-start gap-2 text-xs text-slate-600 leading-normal font-light"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 mt-0.5 shrink-0" />
                            <span className="line-clamp-2">{benefit}</span>
                          </li>
                        ))}
                        {serv.benefits.length > 3 && (
                          <li className="text-[10px] text-slate-400 italic pl-5">
                            + {serv.benefits.length - 3} more professional checks included
                          </li>
                        )}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Card CTA Footer leading to Direct Booking Portal or Call */}
                <div className="p-6 sm:px-7 sm:pb-7 pt-4 border-t border-slate-100 flex items-center justify-between bg-slate-50/25">
                  <div>
                    <span className="block text-[10px] font-mono text-slate-400 leading-none">
                      {serv.baseRate > 0 ? 'Starting from' : 'Service Type'}
                    </span>
                    <div className="flex items-baseline mt-1 leading-none">
                      <span className="font-mono text-base sm:text-lg font-extrabold text-slate-900">
                        {ratesText}
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono ml-1">/{serv.rateUnit.split(' ')[0]}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {/* Secondary button links check list */}
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedScopeId(serv.id);
                        onSelectService(serv.id);
                      }}
                      className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-[11px] py-2 px-3 rounded-xl transition-all cursor-pointer"
                      title="View room list details"
                    >
                      Checklist
                    </button>

                    {(() => {
                      const isCallOnly = serv.baseRate <= 0 || serv.id === 'window' || serv.id === 'gutter';
                      return (
                        <a
                          id={`btn-book-${serv.id}`}
                          href={isCallOnly ? `tel:${COMPANY_CONTACT.phone}` : COMPANY_CONTACT.bookingUrl}
                          target={isCallOnly ? undefined : '_blank'}
                          rel={isCallOnly ? undefined : 'noopener noreferrer'}
                          className="inline-flex items-center gap-1 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs py-2 px-3.5 rounded-xl shadow-sm hover:shadow transition-all transform hover:-translate-y-0.5 cursor-pointer"
                        >
                          <span>{isCallOnly ? 'Call' : 'Book'}</span>
                          {isCallOnly ? <Phone className="w-3.5 h-3.5" /> : <ArrowRight className="w-3 h-3" />}
                        </a>
                      );
                    })()}
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* Dynamic Booking Portal Quick Highlight */}
        <div className="mt-12 p-6 rounded-3xl bg-blue-50/40 border border-blue-105 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3.5">
            <div className="p-2.5 bg-blue-102 text-blue-600 rounded-2xl shrink-0">
              <Sparkles className="w-5.5 h-5.5" />
            </div>
            <div>
              <h4 className="font-display font-bold text-[15px] text-slate-900">Get Pricing & Book Online in Seconds</h4>
              <p className="text-xs text-slate-500 mt-0.5 leading-snug">Choose your cleaning needs, see clear upfront pricing, and reserve your local appointment slot in a few clicks.</p>
            </div>
          </div>
          <a
            id="services-koala-footer-cta"
            href={COMPANY_CONTACT.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full md:w-auto inline-flex items-center justify-center gap-2 bg-slate-900 text-white hover:bg-slate-800 font-bold text-xs px-5 py-3 rounded-xl shadow-sm transition-colors cursor-pointer shrink-0"
          >
            Go To Live Booking Portal
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

      </div>

      {/* Renders full high-fidelity Dialog Modal of Room Scope details */}
      {selectedScopeId && activeScope && (
        <div id="scope-dialog-overlay" className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div 
            id="scope-dialog-card"
            className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[85vh] flex flex-col overflow-hidden border border-slate-100 animate-slideUp"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header section */}
            <div className="p-6 border-b border-slate-150 flex items-start justify-between bg-slate-900 text-white relative">
              <div className="absolute top-0 right-0 w-48 h-48 bg-blue-600/10 rounded-full blur-2xl pointer-events-none" />
              <div className="space-y-1">
                <span className="text-[10px] font-mono tracking-widest text-blue-400 font-bold uppercase leading-none">
                  {activeScope.subtitle || 'Service Scope'}
                </span>
                <h3 className="font-display font-black text-xl sm:text-2xl text-white tracking-tight leading-none mt-1">
                  {activeScope.name}
                </h3>
              </div>
              <button 
                id="btn-close-dialog"
                onClick={() => setSelectedScopeId(null)}
                className="p-1.5 hover:bg-white/10 text-slate-300 hover:text-white rounded-lg transition-colors cursor-pointer"
                title="Close Window"
              >
                <X className="w-5.5 h-5.5" />
              </button>
            </div>

            {/* Content body index (scrollable) */}
            <div className="overflow-y-auto p-6 md:p-8 space-y-6 flex-grow">
              
              {/* Intro notes */}
              {activeScope.introText && (
                <div className="p-4 bg-blue-50/50 rounded-2xl border border-blue-550/10 flex gap-3 text-slate-650 text-xs sm:text-sm leading-relaxed">
                  <Info className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                  <div>{activeScope.introText}</div>
                </div>
              )}

              {/* Extras indicators banner */}
              {activeScope.hasBasicInclusions && (
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-100">
                  <BadgeCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Includes everything in our Basic Clean, along with these key extras:</span>
                </div>
              )}

              {/* Room Checklists (Grid formatting) */}
              {activeScope.groups && activeScope.groups.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                  {activeScope.groups.map((group: ChecklistGroup, idx: number) => (
                    <div 
                      key={idx}
                      id={`dialog-scope-group-${idx}`}
                      className="bg-slate-50 border border-slate-150 p-5 rounded-2xl space-y-3.5 hover:border-slate-200 transition-colors"
                    >
                      <h4 className="font-display font-extrabold text-[#3a2d0b] bg-amber-500/10 border border-amber-500/20 rounded-lg text-xs tracking-wider uppercase px-3 py-1.5 w-fit flex items-center gap-1.5">
                        <FileCheck2 className="w-4 h-4 text-amber-600" />
                        {group.room}
                      </h4>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5">
                        {group.items.map((item: string, itemI: number) => (
                          <li 
                            key={itemI}
                            className="flex items-start gap-2 text-xs text-slate-600 leading-tight font-light"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 mt-0.5 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}

              {/* Points (For Single-Level utilities) */}
              {activeScope.points && activeScope.points.length > 0 && (
                <div className="space-y-4 pt-2">
                  <h4 className="font-display font-bold text-xs tracking-wider uppercase text-slate-400">
                    Services Core Attributes & Details:
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {activeScope.points.map((point: string, idx: number) => {
                      const [title, desc] = point.split(': ');
                      return (
                        <div 
                          key={idx}
                          id={`dialog-point-${idx}`}
                          className="bg-slate-50 border border-slate-150 p-4.5 rounded-2xl flex items-start gap-3.5"
                        >
                          <div className="p-2 bg-blue-100 text-blue-600 rounded-xl shrink-0 mt-0.5">
                            <BadgeCheck className="w-4 h-4" />
                          </div>
                          <div className="space-y-1">
                            <h5 className="font-display font-bold text-sm text-slate-850">{title}</h5>
                            {desc && <p className="text-xs text-slate-505 leading-relaxed font-light">{desc}</p>}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

            </div>

            {/* Footer action bar */}
            <div className="p-5.5 bg-slate-50 border-t border-slate-150 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-xs text-slate-500 text-center sm:text-left flex items-center gap-1.5">
                <Phone className="w-4 h-4 text-blue-600 animate-bounce" />
                <span>Need modifications or commercial walkthroughs? Speak to dispatch at <strong>(517) 888-0019</strong></span>
              </div>
              
              <div className="flex items-center gap-3 w-full sm:w-auto shrink-0 justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedScopeId(null)}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-slate-205 hover:bg-slate-100 text-slate-600 font-semibold text-xs transition-colors cursor-pointer"
                >
                  Close Scope
                </button>
                <a
                  href={COMPANY_CONTACT.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs py-2.5 px-5 rounded-xl shadow-md cursor-pointer"
                >
                  <span>Book Online Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
