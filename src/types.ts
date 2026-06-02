/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ServiceCategory = 'all' | 'residential' | 'commercial' | 'exterior';

export interface CleaningService {
  id: string;
  name: string;
  category: ServiceCategory;
  description: string;
  benefits: string[];
  baseRate: number;
  rateUnit: string;
  iconName: string;
}

export interface ServiceAddOn {
  id: string;
  name: string;
  price: number;
  description: string;
  iconName: string;
}

export interface CustomerReview {
  id: string;
  name: string;
  location: string;
  rating: number;
  date: string;
  text: string;
  serviceType: string;
  platform: 'google' | 'yelp' | 'facebook';
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'booking' | 'service' | 'safety';
}

export interface ContactInquiry {
  name: string;
  email: string;
  phone: string;
  serviceId: string;
  notes: string;
  zipCode: string;
}
