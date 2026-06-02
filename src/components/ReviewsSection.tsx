/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Star, Search, Filter, MessageSquare, ExternalLink, Calendar, Check } from 'lucide-react';
import { REVIEWS } from '../data';
import { CustomerReview } from '../types';

export default function ReviewsSection() {
  const [activePlatform, setActivePlatform] = useState<'all' | 'google' | 'yelp' | 'facebook'>('all');
  const [searchKey, setSearchKey] = useState('');

  // Platforms metadata
  const platformStats = [
    { key: 'all', label: 'All Reviews', count: REVIEWS.length, avg: '4.9', totalCount: REVIEWS.length },
    { key: 'google', label: 'Google Business', count: REVIEWS.filter(r => r.platform === 'google').length, avg: '4.9', totalCount: '148 reviews' },
    { key: 'yelp', label: 'Yelp Rating', count: REVIEWS.filter(r => r.platform === 'yelp').length, avg: '4.9', totalCount: '32 reviews' },
    { key: 'facebook', label: 'Facebook Recs', count: REVIEWS.filter(r => r.platform === 'facebook').length, avg: '100%', totalCount: '64 recommendations' }
  ];

  // Filtering logic
  const filteredReviews = REVIEWS.filter((review) => {
    const matchPlatform = activePlatform === 'all' || review.platform === activePlatform;
    const matchSearch = 
      review.name.toLowerCase().includes(searchKey.toLowerCase()) ||
      review.location.toLowerCase().includes(searchKey.toLowerCase()) ||
      review.text.toLowerCase().includes(searchKey.toLowerCase()) ||
      review.serviceType.toLowerCase().includes(searchKey.toLowerCase());
    return matchPlatform && matchSearch;
  });

  return (
    <section 
      id="reviews"
      className="py-16 lg:py-24 bg-white border-b border-slate-150"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Head headings */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-mono tracking-widest text-blue-600 font-bold uppercase py-1.5 px-3 bg-blue-50 rounded-full">
            Real Experiences, Authentic Testimonials
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
            Integrated Customer Feedbacks
          </h2>
          <p className="text-sm sm:text-base text-slate-500">
            Read transparent reviews from families, property managers, and business owners throughout Jackson, Michigan and surrounding areas.
          </p>
        </div>

        {/* Aggregated platform ratings scoreboard cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
          {[
            {
              platform: 'Google Business',
              score: '4.9',
              suffix: '/5.0',
              reviewsCount: '148 genuine ratings',
              theme: 'bg-blue-50/50 border-blue-100 text-blue-600',
              link: 'https://share.google/FMkgaDueU6XXmy0Gj'
            },
            {
              platform: 'Yelp Professional',
              score: '4.9',
              suffix: '/5.0',
              reviewsCount: '32 detailed validations',
              theme: 'bg-red-50/50 border-red-100 text-red-600',
              link: undefined
            },
            {
              platform: 'Facebook Communities',
              score: '100%',
              suffix: '',
              reviewsCount: '64 recommendations',
              theme: 'bg-indigo-50/50 border-indigo-100 text-indigo-650',
              link: undefined
            }
          ].map((scoreBoard, sIdx) => {
            const isGoogle = scoreBoard.platform === 'Google Business';
            const CardType = isGoogle ? 'a' : 'div';
            const linkProps = isGoogle ? { 
              href: scoreBoard.link, 
              target: '_blank', 
              rel: 'noopener noreferrer',
              title: 'Verify our 4.9 rating on Google My Business'
            } : {};

            return (
              <CardType 
                key={scoreBoard.platform} 
                id={`scoreboard-card-${sIdx}`}
                className={`bg-slate-50/40 p-6 rounded-3xl border border-slate-150 flex flex-col items-center text-center transition-all duration-200 outline-none ${
                  isGoogle 
                    ? 'hover:scale-[1.02] hover:bg-yellow-50/15 hover:border-yellow-200 cursor-pointer shadow-sm' 
                    : 'hover:scale-[1.01]'
                }`}
                {...linkProps}
              >
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-450 flex items-center gap-1">
                  {scoreBoard.platform}
                  {isGoogle && <span className="text-[9px] text-blue-500 font-sans tracking-normal bg-blue-50 px-1 py-0.5 rounded leading-none lowercase">Verify</span>}
                </span>
                <div className="flex items-baseline gap-0.5 mt-3">
                  <span className="text-3xl font-display font-black leading-none text-slate-900">{scoreBoard.score}</span>
                  <span className="text-xs text-slate-400 font-bold font-mono">{scoreBoard.suffix}</span>
                </div>
                <div className="flex gap-0.5 my-2.5">
                  {[...Array(5)].map((_, starI) => (
                    <Star 
                      key={starI} 
                      className={`w-4 h-4 text-amber-400 ${
                        isGoogle && starI === 4 ? 'fill-amber-400 opacity-50' : 'fill-amber-400'
                      }`} 
                    />
                  ))}
                </div>
                <span className="text-xs text-slate-505 font-light">
                  {scoreBoard.reviewsCount}
                </span>
              </CardType>
            );
          })}
        </div>

        {/* Interaction Bar: Search and Tabs */}
        <div className="bg-slate-50 rounded-2xl p-4 border border-slate-150 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-8">
          
          {/* Platform Tabs inside filter bar */}
          <div id="review-tabs" className="flex flex-wrap gap-1.5 shrink-0">
            {platformStats.map((plat) => (
              <button
                key={plat.key}
                id={`tab-review-${plat.key}`}
                onClick={() => setActivePlatform(plat.key as any)}
                className={`px-3.5 py-2 rounded-xl font-semibold text-xs transition-colors flex items-center gap-1.5 ${
                  activePlatform === plat.key
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'bg-white hover:bg-slate-100/60 text-slate-650 border border-slate-200'
                }`}
              >
                <span>{plat.label}</span>
                <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md ${
                  activePlatform === plat.key ? 'bg-slate-800 text-blue-400' : 'bg-slate-100 text-slate-500'
                }`}>
                  {plat.count}
                </span>
              </button>
            ))}
          </div>

          {/* Interactive Search reviews inputs */}
          <div className="relative flex-grow max-w-sm">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400 pointer-events-none">
              <Search className="w-4 h-4" />
            </span>
            <input
              id="input-reviews-search"
              type="text"
              value={searchKey}
              onChange={(e) => setSearchKey(e.target.value)}
              placeholder="Search keyword (e.g. 'deep clean', 'kids', 'dog')..."
              className="w-full bg-white border border-slate-200 focus:border-blue-500 rounded-xl py-2.5 pl-9 pr-4 text-xs font-normal text-slate-800 outline-none transition-colors"
            />
          </div>

        </div>

        {/* Reviews Grid Display List */}
        {filteredReviews.length > 0 ? (
          <div id="reviews-card-deck" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredReviews.map((review, rIdx) => (
              <div
                key={review.id}
                id={`customer-review-card-${review.id}`}
                className="bg-white p-6 rounded-3xl border border-slate-100 hover:border-slate-200 shadow-sm hover:shadow-md flex flex-col justify-between transition-all duration-300 relative"
              >
                {/* Platform Badge upper-right corner */}
                <div className="absolute top-6 right-6">
                  {review.platform === 'google' && (
                    <span className="text-[10px] font-mono text-blue-600 bg-blue-50 border border-blue-105 px-2 py-0.5 rounded-md font-bold uppercase">
                      Google
                    </span>
                  )}
                  {review.platform === 'yelp' && (
                    <span className="text-[10px] font-mono text-red-600 bg-red-50 border border-red-105 px-2 py-0.5 rounded-md font-bold uppercase">
                      Yelp
                    </span>
                  )}
                  {review.platform === 'facebook' && (
                    <span className="text-[10px] font-mono text-indigo-600 bg-indigo-50 border border-indigo-105 px-2 py-0.5 rounded-md font-bold uppercase">
                      FB Rec
                    </span>
                  )}
                </div>

                <div className="space-y-4">
                  {/* Testimonial Stars & Date */}
                  <div className="flex items-center gap-1.5">
                    <div className="flex gap-0.5">
                      {[...Array(review.rating)].map((_, starI) => (
                        <Star key={starI} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <span className="text-[10px] font-mono text-slate-400 font-medium">{review.date}</span>
                  </div>

                  {/* Body Text */}
                  <blockquote className="text-xs sm:text-[13px] text-slate-650 leading-relaxed font-light italic whitespace-pre-line">
                    "{review.text}"
                  </blockquote>
                </div>

                {/* Reviewer Details Footer */}
                <div className="mt-5 pt-4 border-t border-slate-50 flex items-center justify-between">
                  <div>
                    <div className="font-display font-semibold text-xs text-slate-900 flex items-center gap-1">
                      {review.name}
                      <span className="inline-block w-3.5 h-3.5 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center scale-90" title="Verified Customer">
                        <Check className="w-2.5 h-2.5 stroke-[4]" />
                      </span>
                    </div>
                    <span className="text-[10px] text-slate-405 leading-none block mt-0.5">
                      {review.location}
                    </span>
                  </div>

                  <span className="text-[10px] font-mono font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md shrink-0">
                    {review.serviceType}
                  </span>
                </div>

              </div>
            ))}
          </div>
        ) : (
          <div id="reviews-empty-state" className="text-center py-12 bg-slate-50 rounded-3xl border border-dashed border-slate-200">
            <MessageSquare className="w-9 h-9 text-slate-350 mx-auto mb-3" />
            <span className="block text-sm font-semibold text-slate-700">No matching testimonials found</span>
            <span className="block text-xs text-slate-400 mt-1">Try clearing your search filters or input different keywords.</span>
            <button
              id="btn-reviews-reset"
              onClick={() => { setSearchKey(''); setActivePlatform('all'); }}
              className="mt-4 inline-flex items-center gap-1 bg-white border border-slate-200 hover:border-slate-300 text-xs text-slate-600 font-bold px-3.5 py-2 rounded-xl transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
