/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ServicesShowcase from './components/ServicesShowcase';
import BookingCalculator from './components/BookingCalculator';
import CoverageChecker from './components/CoverageChecker';
import ReviewsSection from './components/ReviewsSection';
import FAQSection from './components/FAQSection';
import ContactInquiry from './components/ContactInquiry';
import Footer from './components/Footer';

export default function App() {
  const [selectedServiceId, setSelectedServiceId] = useState<string>('basic');

  return (
    <div id="app-root" className="min-h-screen bg-slate-50/40 text-slate-800 selection:bg-blue-600 selection:text-white flex flex-col justify-between">
      
      {/* Header Navigation */}
      <Header />

      {/* Main Sections */}
      <main id="main-content" className="flex-grow">
        {/* Hero Presentation */}
        <Hero />

        {/* Services Showcase Panel */}
        <ServicesShowcase onSelectService={setSelectedServiceId} />

        {/* Interactive Estimator / Calculator */}
        <BookingCalculator 
          selectedServiceId={selectedServiceId} 
          setSelectedServiceId={setSelectedServiceId} 
        />

        {/* Localized Coverage Checker (SEO) */}
        <CoverageChecker />

        {/* Reviews Testimonial Carousel Dashboard */}
        <ReviewsSection />

        {/* Accordions FAQ Block */}
        <FAQSection />

        {/* Callback Request / Custom Estimates Form */}
        <ContactInquiry />
      </main>

      {/* Footer Navigation Credits */}
      <Footer />

    </div>
  );
}
