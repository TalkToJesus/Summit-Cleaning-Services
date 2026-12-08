/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { MapPin, Search, CheckCircle2, AlertTriangle, ChevronRight, Calendar } from 'lucide-react';
import { SERVICE_AREAS, COMPANY_CONTACT } from '../data';

export default function CoverageChecker() {
  const [zipInput, setZipInput] = useState('');
  const [checked, setChecked] = useState(false);
  const [foundArea, setFoundArea] = useState<{ city: string; zip: string; county: string } | null>(null);

  const handleSearchZip = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanZip = zipInput.trim();
    if (!cleanZip) return;

    const match = SERVICE_AREAS.find((area) => area.zip === cleanZip);
    setChecked(true);
    setFoundArea(match || null);
  };

  // Unique lists of coverage cities
  const uniqueCities = Array.from(new Set(SERVICE_AREAS.map((a) => a.city))).sort();

  return (
    <section 
      id="coverage"
      className="py-16 bg-slate-900 text-white relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-850 via-slate-900 to-slate-950 -z-10" />
      <div className="absolute top-0 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Information column: SEO Optimization Area */}
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono tracking-widest text-blue-400 font-bold uppercase py-1 px-3 bg-blue-500/10 rounded-full border border-blue-500/20">
              Coverage Service Area
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-50 tracking-tight leading-tight">
              Proudly Serving Jackson County & Surrounding Locations
            </h2>
            <p className="text-sm sm:text-base text-slate-350 leading-relaxed font-light">
              We started here in mid-Michigan, bringing consistent, sparkling standards to local households, vacation rental investors, and small business owners. Our professionals are active across the region daily.
            </p>
            <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-3 text-xs text-slate-300 leading-normal flex items-start gap-2 max-w-xl">
              <span className="text-blue-400 font-bold shrink-0 mt-0.5">ℹ️</span>
              <span>Please note: For jobs located over 30 miles from Jackson, a dynamic fuel mileage/travel fee may be assessed for our cleaners to cover transport.</span>
            </div>

            {/* List of cities */}
            <div className="space-y-3 pt-2">
              <span className="block text-xs font-mono font-bold tracking-wider text-slate-400 uppercase">
                Active service townships & municipalities:
              </span>
              <div id="coverage-cities-grid" className="grid grid-cols-2 sm:grid-cols-3 gap-y-2.5 gap-x-4">
                {uniqueCities.map((city) => (
                  <div key={city} className="flex items-center gap-2 text-xs text-slate-300 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                    <span>{city}, MI</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Checker Interface Column */}
          <div className="lg:col-span-6">
            <div className="bg-slate-950/60 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-2xl space-y-6">
              
              <div>
                <h3 className="font-display font-semibold text-[17px] text-slate-100 flex items-center gap-2">
                  <MapPin className="w-4.5 h-4.5 text-blue-400" />
                  Is Summit Active in Your Neighborhood?
                </h3>
                <p className="text-xs text-slate-400 mt-1.5 leading-relaxed font-light">
                  Enter your 5-digit zip code to see if we serve your area.
                </p>
              </div>

              {/* ZIP Input form */}
              <form onSubmit={handleSearchZip} className="flex gap-2.5">
                <div className="relative flex-grow">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-500 pointer-events-none">
                    <Search className="w-4 h-4" />
                  </span>
                  <input
                    id="input-coverage-zip"
                    type="text"
                    maxLength={5}
                    value={zipInput}
                    onChange={(e) => {
                      setChecked(false);
                      setZipInput(e.target.value.replace(/\D/g, ''));
                    }}
                    placeholder="Enter 5-Digit ZIP (e.g. 49201)"
                    className="w-full bg-slate-900 border border-slate-800 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-xl py-3.5 pl-10 pr-4 text-xs font-mono text-slate-200 outline-none transition-all placeholder:text-slate-500"
                  />
                </div>
                <button
                  id="btn-coverage-zip-check"
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs px-5 py-3.5 rounded-xl transition-colors shrink-0 flex items-center gap-1.5 cursor-pointer"
                >
                  Check Area
                </button>
              </form>

              {/* Results Alerts Display */}
              {checked && (
                <div id="coverage-result-wrapper">
                  {foundArea ? (
                    <div id="coverage-success-card" className="p-4.5 bg-blue-500/10 border border-blue-500/20 rounded-2xl flex items-start gap-3.5">
                      <div className="p-2 bg-blue-500/10 text-blue-400 rounded-xl shrink-0">
                        <CheckCircle2 className="w-5 h-5" />
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-display font-semibold text-sm text-blue-300">
                          Great News! We Cover Your Area.
                        </h4>
                        <p className="text-xs text-slate-355 leading-relaxed font-light">
                          Our cleaning crew serves <strong className="text-white">{foundArea.city}, MI</strong> (Zip: <span className="font-mono">{foundArea.zip}</span>, {foundArea.county} County). You can view pricing and book online instantly!
                        </p>
                        <div className="pt-2">
                          <a
                             id="btn-coverage-book-instant"
                             href={COMPANY_CONTACT.bookingUrl}
                             target="_blank"
                             rel="noopener noreferrer"
                             className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-400 hover:text-blue-350"
                          >
                            <span>Book Your Cleaning Appointment</span>
                            <Calendar className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div id="coverage-fallback-card" className="p-4.5 bg-yellow-500/5 border border-yellow-500/20 rounded-2xl flex items-start gap-3.5">
                      <div className="p-2 bg-yellow-500/10 text-yellow-505 rounded-xl shrink-0">
                        <AlertTriangle className="w-5 h-5 text-amber-400" />
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-display font-semibold text-sm text-amber-300">
                          Outside Our Standard Online Booking Area
                        </h4>
                        <p className="text-xs text-slate-355 leading-relaxed font-light">
                          Zip code <span className="font-mono text-white">{zipInput}</span> is slightly outside our standard automated service circle. However, we can often schedule custom appointments for nearby neighborhoods!
                        </p>
                        <div className="pt-2">
                          <a
                            id="btn-coverage-reach-inquire"
                            href="#contact"
                            onClick={(e) => {
                              e.preventDefault();
                              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                            }}
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400 hover:text-amber-300"
                          >
                            <span>Inquire with Our Team</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Service Areas details */}
              <div className="flex items-center justify-between text-[11px] text-slate-450 border-t border-slate-800 pt-4">
                <span>Vetted Crews • Fully Insured</span>
                <span className="text-blue-400 font-medium">Licensed in Michigan</span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
