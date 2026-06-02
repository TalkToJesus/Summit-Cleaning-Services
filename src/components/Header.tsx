/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Sparkles, Menu, X, Phone, Calendar, Gift, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { COMPANY_CONTACT } from '../data';
const logoImg = 'https://lh3.googleusercontent.com/d/1u96xzpNDzKEXAvdfjs_DsEVq6ulNw-bt';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Pricing Estimator', href: '#calculator' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Service Area', href: '#coverage' },
    { name: 'FAQs', href: '#faq' },
    { name: 'Contact', href: '#contact' }
  ];

  const handleScroll = (href: string) => {
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const offset = 80; // height of sticky header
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
    <header 
      id="main-header"
      className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm transition-all duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-24">
          
          {/* Logo Brand Brand */}
          <div className="flex-shrink-0">
            <a 
              id="brand-logo"
              href="#" 
              onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="flex items-center gap-2 group cursor-pointer"
            >
              <div className="relative flex items-center justify-start h-16 transition-all grow-0 shrink-0">
                <img 
                  src={logoImg} 
                  alt="Summit Cleaning Logo"
                  className="h-16 w-auto object-contain object-left group-hover:scale-[1.03] transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
              </div>
            </a>
          </div>

          {/* Desktop Navigation Links */}
          <nav id="desktop-nav" className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                id={`nav-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleScroll(link.href);
                }}
                className="text-sm font-bold text-slate-700 hover:text-blue-600 transition-colors relative py-2 group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Call & CTA Group */}
          <div id="header-actions" className="hidden lg:flex items-center gap-4">
            <a
              id="header-phone-link"
              href={`tel:${COMPANY_CONTACT.phone}`}
              className="flex items-center gap-2 text-sm font-semibold text-slate-800 hover:text-blue-600 transition-colors bg-slate-50 hover:bg-blue-50/50 px-3.5 py-2 rounded-xl border border-slate-150"
            >
              <Phone className="w-4 h-4 text-blue-600" />
              <span>{COMPANY_CONTACT.phone}</span>
            </a>
            
            <a
              id="header-gift-link"
              href={COMPANY_CONTACT.giftCardUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-blue-600 transition-colors"
            >
              <Gift className="w-4 h-4 text-pink-500 animate-bounce" />
              <span>Gift Cards</span>
            </a>

            <a
              id="header-book-cta"
              href={COMPANY_CONTACT.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold text-sm px-5 py-2.5 rounded-xl shadow-md shadow-blue-600/20 hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-600/35 transition-all duration-300 transform hover:-translate-y-0.5"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Online</span>
            </a>
          </div>

          {/* Mobile Hamburguer Toggle */}
          <div className="flex lg:hidden items-center gap-3">
            <a
              id="mobile-call-icon"
              href={`tel:${COMPANY_CONTACT.phone}`}
              className="p-2.5 bg-slate-50 rounded-xl border border-slate-150 text-slate-700 hover:text-blue-600"
              title="Call Summit"
            >
              <Phone className="w-5 h-5" />
            </a>
            <button
              id="mobile-drawer-toggle"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2.5 text-slate-700 hover:text-blue-600 bg-slate-50 hover:bg-slate-150 rounded-xl border border-slate-150 focus:outline-none transition-colors"
              aria-label="Toggle Navigation Drawer"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer (with slide animation) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden bg-white border-b border-slate-150 shadow-inner overflow-hidden"
          >
            <div className="px-4 pt-3 pb-6 space-y-4">
              <div className="grid grid-cols-2 gap-3 pb-3 border-b border-slate-150">
                <a
                  key="mob-nav-gift"
                  id="mobile-nav-gift-card"
                  href={COMPANY_CONTACT.giftCardUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 p-3 bg-pink-50 hover:bg-pink-100/70 border border-pink-100 text-pink-700 rounded-xl font-medium text-xs transition-colors"
                >
                  <Gift className="w-4 h-4" />
                  Gift Cards
                </a>
                <a
                  key="mob-nav-call"
                  id="mobile-nav-phone-call"
                  href={`tel:${COMPANY_CONTACT.phone}`}
                  className="flex items-center justify-center gap-2 p-3 bg-slate-50 hover:bg-slate-100 border border-slate-150 text-slate-700 rounded-xl font-medium text-xs transition-colors"
                >
                  <Phone className="w-4 h-4 text-blue-600" />
                  {COMPANY_CONTACT.phone}
                </a>
              </div>

              <div className="space-y-1">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    id={`mob-nav-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleScroll(link.href);
                    }}
                    className="block px-4 py-3 rounded-xl text-base font-semibold text-slate-700 hover:text-blue-600 hover:bg-blue-50/50 transition-all"
                  >
                    {link.name}
                  </a>
                ))}
              </div>

              <div className="pt-2">
                <a
                  id="mobile-drawer-book-cta"
                  href={COMPANY_CONTACT.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-center py-3.5 px-4 rounded-xl shadow-lg shadow-blue-600/10 transition-all duration-200"
                >
                  <Calendar className="w-5 h-5" />
                  <span>Book Online Now</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
