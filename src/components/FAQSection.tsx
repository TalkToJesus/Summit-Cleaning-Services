/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle, Shield, Calendar, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { FAQS } from '../data';

export default function FAQSection() {
  const [expandedFaqId, setExpandedFaqId] = useState<string | null>(null);
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<'all' | 'booking' | 'service' | 'safety'>('all');

  const categories = [
    { key: 'all', label: 'All FAQs', icon: Sparkles },
    { key: 'booking', label: 'Booking & Cancellations', icon: Calendar },
    { key: 'safety', label: 'Safety, Bonding & Licensing', icon: Shield },
    { key: 'service', label: 'Inclusions & Product Safety', icon: HelpCircle }
  ];

  const filteredFaqs = FAQS.filter(
    (faq) => activeCategoryFilter === 'all' || faq.category === activeCategoryFilter
  );

  const toggleAccordion = (id: string) => {
    if (expandedFaqId === id) {
      setExpandedFaqId(null);
    } else {
      setExpandedFaqId(id);
    }
  };

  return (
    <section 
      id="faq"
      className="py-16 lg:py-24 bg-white border-b border-slate-100"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Head headings */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <span className="text-xs font-mono tracking-widest text-blue-600 font-bold uppercase py-1 px-2.5 bg-blue-50 rounded-full">
            Frequently Asked Queries
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
            Have Questions? We Have Answers
          </h2>
          <p className="text-sm sm:text-base text-slate-500">
            Learn more about our service guarantees, cancellation guidelines, and online scheduling.
          </p>
        </div>

        {/* Categories togglers filter */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {categories.map((cat) => {
            const IconComp = cat.icon;
            const isActive = activeCategoryFilter === cat.key;
            return (
              <button
                key={cat.key}
                id={`btn-faq-cat-${cat.key}`}
                onClick={() => {
                  setExpandedFaqId(null);
                  setActiveCategoryFilter(cat.key as any);
                }}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl font-semibold text-xs border transition-all ${
                  isActive
                    ? 'bg-slate-900 text-white border-slate-900 shadow-md shadow-slate-900/5'
                    : 'bg-white hover:bg-slate-55 border-slate-200 text-slate-600'
                }`}
              >
                <IconComp className="w-3.5 h-3.5 shrink-0" />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Accordions List */}
        <div id="faq-accordions-group" className="space-y-4">
          {filteredFaqs.map((faq) => {
            const isExpanded = expandedFaqId === faq.id;
            return (
              <div
                key={faq.id}
                id={`faq-item-card-${faq.id}`}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isExpanded 
                    ? 'bg-slate-50/50 border-blue-200 ring-1 ring-blue-500/5' 
                    : 'bg-white border-slate-150 hover:border-slate-250'
                }`}
              >
                {/* Accordion trigger button */}
                <button
                  id={`btn-faq-accordion-toggle-${faq.id}`}
                  onClick={() => toggleAccordion(faq.id)}
                  className="w-full flex items-center justify-between text-left p-5 sm:p-6 focus:outline-none cursor-pointer"
                >
                  <span className="font-display font-bold text-sm sm:text-base text-slate-950">
                    {faq.question}
                  </span>
                  <span className={`p-1 rounded-lg shrink-0 transition-colors ${
                    isExpanded ? 'bg-blue-100 text-blue-800' : 'bg-slate-50 text-slate-500'
                  }`}>
                    {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </span>
                </button>

                {/* Collapsible panel with motion height */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      id={`faq-collapsed-panel-${faq.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-0 text-xs sm:text-[13px] text-slate-600 leading-relaxed font-light border-t border-slate-100/50 whitespace-pre-line">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
