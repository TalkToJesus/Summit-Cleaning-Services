/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Phone, Mail, MapPin, Facebook, Instagram, ShieldCheck, Heart, Gift } from 'lucide-react';
import { COMPANY_CONTACT, SERVICE_AREAS } from '../data';
const logoImg = 'https://lh3.googleusercontent.com/d/1u96xzpNDzKEXAvdfjs_DsEVq6ulNw-bt';

export default function Footer() {
  
  const handleScroll = (href: string) => {
    const element = document.querySelector(href);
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

  const currentYear = new Date().getFullYear();

  // Get first 8 towns to list cleanly
  const coverTownships = Array.from(new Set(SERVICE_AREAS.map((a) => a.city))).slice(0, 8);

  return (
    <footer 
      id="main-footer"
      className="bg-slate-950 text-slate-400 pt-16 pb-8 border-t border-slate-900 relative overflow-hidden"
    >
      {/* Visual glowing subtle points */}
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl -z-10 translate-y-24 translate-x-12" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 border-b border-slate-900 pb-12 mb-12">
          
          {/* Brand Presentation Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-3">
              <div className="relative flex items-center justify-start h-12 transition-all grow-0 shrink-0">
                <img 
                  src={logoImg} 
                  alt="Summit Cleaning Logo"
                  className="h-12 w-auto object-contain object-left brightness-0 invert"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            
            <p className="text-xs sm:text-[13px] text-slate-400 leading-relaxed font-normal max-w-sm">
              Jackson’s premier residential, commercial, and vacation turnover professionals. We marry transparent online pricing with meticulous, fully insured specialists to provide unparalleled clean-up excellence.
            </p>

            {/* Direct Social Links */}
            <div className="flex items-center gap-3 pt-1">
              <a 
                id="footer-social-facebook"
                href={COMPANY_CONTACT.socials.facebook} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="p-2.5 bg-slate-900 hover:bg-blue-600/20 hover:text-blue-400 border border-slate-800 hover:border-blue-500/30 rounded-xl transition-all"
                title="Facebook Community Page"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a 
                id="footer-social-instagram"
                href={COMPANY_CONTACT.socials.instagram} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="p-2.5 bg-slate-900 hover:bg-blue-600/20 hover:text-blue-400 border border-slate-800 hover:border-blue-500/30 rounded-xl transition-all"
                title="Instagram Posts Feed"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a 
                id="footer-social-email"
                href={`mailto:${COMPANY_CONTACT.email}`}
                className="p-2.5 bg-slate-900 hover:bg-blue-600/20 hover:text-blue-400 border border-slate-800 hover:border-blue-500/30 rounded-xl transition-all"
                title="Send direct email inquiry"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Indices Table Column */}
          <div className="lg:col-span-3 space-y-4">
            <span className="block text-[10px] font-mono font-bold uppercase tracking-widest text-slate-500">
              Navigation Index
            </span>
            <ul className="space-y-2 text-xs">
              {[
                { name: 'Core Services', href: '#services' },
                { name: 'Custom Quote Estimator', href: '#calculator' },
                { name: 'Jackson Area Reviews', href: '#reviews' },
                { name: 'Townships Served', href: '#coverage' },
                { name: 'Property Owner FAQs', href: '#faq' },
                { name: 'Submit Callback inquiry', href: '#contact' }
              ].map((link) => (
                <li key={link.name}>
                  <a
                    id={`footer-nav-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleScroll(link.href);
                    }}
                    className="hover:text-blue-400 hover:underline transition-colors block"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Area Directory list SEO */}
          <div className="lg:col-span-4 space-y-4">
            <span className="block text-[10px] font-mono font-bold uppercase tracking-widest text-slate-500">
              Jackson County Coverages
            </span>
            <p className="text-xs text-slate-450 leading-relaxed max-w-xs">
              Frequent active dispatch runs in Jackson, Spring Arbor, Summit Township, Grass Lake, Michigan Center, Chelsea, Parma, and surrounding mid-Michigan towns.
            </p>
            <div className="flex gap-2 p-3 bg-slate-900 rounded-2xl border border-slate-900/60 max-w-xs">
              <ShieldCheck className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
              <div className="text-[11px] leading-tight text-slate-400">
                <span className="block font-semibold text-slate-200">Official Local Business</span>
                <span className="block mt-0.5">Licensed, Bonded, Background Cleared & Multi-Million Liability Insured.</span>
              </div>
            </div>
          </div>

        </div>

        {/* Small Bottom Copyright Strip */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500 font-normal">
          <div className="flex flex-col sm:flex-row items-center gap-1 sm:gap-2 text-center sm:text-left">
            <span>&copy; {currentYear} Summit Cleaning Services. All Rights Reserved.</span>
            <span className="hidden sm:inline">|</span>
            <a 
              id="footer-gift-bold-link"
              href={COMPANY_CONTACT.giftCardUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-pink-400 font-semibold hover:underline inline-flex items-center gap-1"
            >
              <Gift className="w-3 h-3 text-pink-500" />
              Give the Gift of Clean
            </a>
          </div>

        </div>

      </div>
    </footer>
  );
}
