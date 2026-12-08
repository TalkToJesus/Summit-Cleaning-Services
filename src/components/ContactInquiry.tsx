/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, Phone, Calendar, ArrowRight, CheckCircle, HelpCircle, FileText, Send, Clock, MapPin } from 'lucide-react';
import { SERVICES, COMPANY_CONTACT } from '../data';
import { ContactInquiry as InquiryType } from '../types';

export default function ContactInquiry() {
  const [formData, setFormData] = useState<InquiryType>({
    name: '',
    email: '',
    phone: '',
    serviceId: 'basic',
    notes: '',
    zipCode: ''
  });

  const [isLoading, setIsLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorText, setErrorText] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    setErrorText('');
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { name, email, phone, notes } = formData;

    // Direct basic validation
    if (!name.trim()) {
      setErrorText('Please specify your name first.');
      return;
    }
    if (!email.trim() && !phone.trim()) {
      setErrorText('Please provide either an email or phone number so we can reach you.');
      return;
    }

    setIsLoading(true);
    
    // Simulate API query transit
    setTimeout(() => {
      setIsLoading(false);
      setSubmitted(true);
      // Reset form variables
      setFormData({
        name: '',
        email: '',
        phone: '',
        serviceId: 'basic',
        notes: '',
        zipCode: ''
      });
    }, 1200);
  };

  return (
    <section 
      id="contact"
      className="py-16 lg:py-24 bg-slate-50/50scroll-mt-10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          
          {/* Quick Informational Guide Column */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <span className="inline-flex items-center gap-1.5 text-xs font-mono tracking-widest text-blue-600 font-bold uppercase py-1 px-2.5 bg-blue-50 rounded-full">
                Get In Touch
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight leading-tight">
                Have Custom Requirements or Questions?
              </h2>
              <p className="text-sm sm:text-base text-slate-500 leading-relaxed font-light">
                Whether you manage a commercial business office, have unique multi-unit Airbnbs, or want a customized weekly housekeeping estimate, we’re ready to assist. Shoot us a message or contact our office directly.
              </p>              {/* Direct Info list details */}
              <div id="contact-info-block" className="space-y-4 pt-4">
                <div className="flex gap-4 p-4 bg-white rounded-2xl border border-slate-100 shadow-sm hover:border-blue-100 transition-colors">
                  <div className="p-3 bg-blue-50 text-blue-600 rounded-xl shrink-0">
                    <Mail className="w-5 h-5 animate-pulse" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-mono tracking-wider font-bold text-slate-400 uppercase">Email Address</span>
                    <a href={`mailto:${COMPANY_CONTACT.email}`} className="text-sm font-bold text-slate-900 hover:text-blue-600 hover:underline transition-colors block mt-0.5">
                      {COMPANY_CONTACT.email}
                    </a>
                  </div>
                </div>

                <div className="flex gap-4 p-4 bg-white rounded-2xl border border-slate-100 shadow-sm hover:border-blue-100 transition-colors">
                  <div className="p-3 bg-blue-50 text-blue-600 rounded-xl shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-mono tracking-wider font-bold text-slate-400 uppercase">Phone Number</span>
                    <a href={`tel:${COMPANY_CONTACT.phone}`} className="text-sm font-bold text-slate-900 hover:text-blue-600 hover:underline transition-colors block mt-0.5">
                      (517) 888-0019
                    </a>
                    <span className="text-[10px] text-slate-400 block mt-0.5 leading-none">Official Jackson Support Line (Call or Text)</span>
                  </div>
                </div>

                <div className="flex gap-4 p-4 bg-white rounded-2xl border border-slate-100 shadow-sm hover:border-blue-100 transition-colors">
                  <div className="p-3 bg-blue-50 text-blue-600 rounded-xl shrink-0">
                    <Clock className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-mono tracking-wider font-bold text-slate-400 uppercase">Hours of Operation</span>
                    <span className="block text-sm font-bold text-slate-900 mt-0.5">
                      Monday - Saturday: 8am - 5pm
                    </span>
                    <span className="text-[10px] text-red-500 font-bold block mt-0.5 leading-none">Sunday: Closed</span>
                  </div>
                </div>

                <div className="flex gap-4 p-4 bg-white rounded-2xl border border-slate-100 shadow-sm hover:border-blue-100 transition-colors">
                  <div className="p-3 bg-blue-50 text-blue-600 rounded-xl shrink-0">
                    <MapPin className="w-5 h-5 text-indigo-600" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-mono tracking-wider font-bold text-slate-400 uppercase">Coverage Location</span>
                    <span className="block text-sm font-bold text-slate-905 mt-0.5 leading-tight">
                      Greater Jackson, MI Area
                    </span>
                    <span className="text-[10px] text-slate-400 block mt-0.5 leading-none">Proudly serving Jackson County properties</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Vetted guarantee board */}
            <div className="pt-6 border-t border-slate-200">
              <div className="flex items-center gap-3 text-slate-600 text-xs font-medium">
                <div className="p-1.5 bg-green-50 text-green-600 rounded-full">
                  <Clock className="w-4 h-4" />
                </div>
                <span><strong>Responsive Desk:</strong> We respond to inquiries within 2 hours during normal business hours.</span>
              </div>
            </div>
          </div>

          {/* Interactive Form card Column */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-150 shadow-sm relative overflow-hidden h-full flex flex-col justify-center">
              
              {submitted ? (
                <div id="contact-success-modal" className="text-center py-10 space-y-5">
                   <div className="mx-auto w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center scale-110">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-display font-extrabold text-2xl text-slate-900 tracking-tight">Inquiry Received!</h3>
                    <p className="text-xs sm:text-sm text-slate-550 max-w-md mx-auto">
                      Thank you for reaching out to Summit Cleaning Services. Our team will review your details and get back to you shortly.
                    </p>
                  </div>
                  <div className="pt-2">
                    <button
                      id="btn-inquiry-reopen"
                      onClick={() => setSubmitted(false)}
                      className="bg-slate-900 hover:bg-slate-850 text-white font-semibold text-xs px-5 py-3 rounded-xl transition-colors cursor-pointer"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-5">
                  <div className="border-b border-slate-100 pb-3 mb-2">
                    <h3 className="font-display font-bold text-lg text-slate-900">Get a Custom Quote</h3>
                    <p className="text-xs text-slate-450 mt-1 leading-none">Feel free to ask questions or describe your cleaning needs.</p>
                  </div>

                  {errorText && (
                    <div id="contact-error-alert" className="p-3 bg-red-50 border border-red-105 text-red-650 text-xs rounded-xl font-medium">
                      ⚠️ {errorText}
                    </div>
                  )}

                  {/* Two Column items */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="block text-[11px] font-mono font-bold uppercase text-slate-450 tracking-wider">Your Name <span className="text-red-500">*</span></label>
                      <input
                        id="input-contact-name"
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="John Doe"
                        className="w-full bg-slate-50 border border-slate-205 focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-xl py-3 px-4 text-xs text-slate-800 outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-[11px] font-mono font-bold uppercase text-slate-450 tracking-wider">Email Address</label>
                      <input
                        id="input-contact-email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="john@example.com"
                        className="w-full bg-slate-50 border border-slate-205 focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-xl py-3 px-4 text-xs text-slate-800 outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="block text-[11px] font-mono font-bold uppercase text-slate-450 tracking-wider">Phone number</label>
                      <input
                        id="input-contact-phone"
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="517-888-0019"
                        className="w-full bg-slate-50 border border-slate-205 focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-xl py-3 px-4 text-xs text-slate-800 outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-[11px] font-mono font-bold uppercase text-slate-450 tracking-wider">Target Location Zip Code</label>
                      <input
                        id="input-contact-zipCode"
                        type="text"
                        name="zipCode"
                        maxLength={5}
                        value={formData.zipCode}
                        onChange={handleInputChange}
                        placeholder="e.g. 49201"
                        className="w-full bg-slate-50 border border-slate-205 focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-xl py-3 px-4 text-xs text-slate-800 outline-none transition-colors"
                      />
                    </div>
                  </div>

                  {/* Dropdown for service */}
                  <div className="space-y-1.5">
                    <label className="block text-[11px] font-mono font-bold uppercase text-slate-450 tracking-wider">Service of Interest</label>
                    <select
                      id="input-contact-serviceId"
                      name="serviceId"
                      value={formData.serviceId}
                      onChange={handleInputChange}
                      className="w-full bg-slate-50 border border-slate-205 focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-xl py-3 px-4 text-xs text-slate-800 outline-none transition-colors cursor-pointer"
                    >
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name} (starting core rate: ${s.baseRate})
                        </option>
                      ))}
                      <option value="custom">Other Custom Commercial / Complex Assignment</option>
                    </select>
                  </div>

                  {/* Notes textareas */}
                  <div className="space-y-1.5">
                    <label className="block text-[11px] font-mono font-bold uppercase text-slate-450 tracking-wider">Describe Your Request</label>
                    <textarea
                      id="input-contact-notes"
                      name="notes"
                      rows={4}
                      value={formData.notes}
                      onChange={handleInputChange}
                      placeholder="Please clarify any specific deadlines, pet situations, special access directions, or custom features you'd like quoted..."
                      className="w-full bg-slate-50 border border-slate-205 focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-xl py-3 px-4 text-xs text-slate-800 outline-none transition-colors resize-none"
                    />
                  </div>

                  <button
                    id="btn-inquiry-submit"
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 bg-slate-900 border border-slate-900 text-white font-bold text-xs py-3.5 px-6 rounded-xl shadow-md cursor-pointer hover:bg-slate-850 hover:border-slate-850 transition-colors"
                    disabled={isLoading}
                  >
                    <span>{isLoading ? 'Delivering Inquiry...' : 'Submit Quote Request'}</span>
                    <Send className="w-4.5 h-4.5 inline shrink-0" />
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
