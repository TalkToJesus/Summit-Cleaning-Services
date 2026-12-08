/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CleaningService, ServiceAddOn, CustomerReview, FAQItem } from './types';

export const SERVICES: CleaningService[] = [
  {
    id: 'basic',
    name: 'Basic Clean',
    category: 'residential',
    description: 'Standard cleaning for routine maintenance. Keep your living areas fresh and tidy at a predictable flat-rate starting option.',
    benefits: [
      'Dusting all open surfaces, shelves, and frames',
      'Sweeping, vacuuming, and damp-mopping all floors',
      'Sanitizing heavy-use kitchen countertops and sink areas',
      'Thorough cleaning and disinfecting of toilets, showers, and tubs',
      'Emptying all trash cans and recycling bins',
      'Making beds and tidying up general living spaces'
    ],
    baseRate: 149,
    rateUnit: 'starting rate',
    iconName: 'Sparkles'
  },
  {
    id: 'deep',
    name: 'Deep Clean',
    category: 'residential',
    description: 'Thorough, highly detailed cleaning designed for periodic refreshes. Resetting your house hygiene by targeting tough, neglected, and hard-to-reach areas.',
    benefits: [
      'Wiping down all baseboards, doors, and doorframes',
      'Deep scrubbing of kitchen tile grout and stovetop grease',
      'Cleaning inside microwave and general exterior appliance detailing',
      'Detailed hand-wiping of reachable light fixtures and ceiling fans',
      'Scrubbing shower doors, hardware, and water spots',
      'Intensified dusting behind and under accessible furniture'
    ],
    baseRate: 199,
    rateUnit: 'starting rate',
    iconName: 'ShieldCheck'
  },
  {
    id: 'rental',
    name: 'Short Term Rental / Airbnb',
    category: 'residential',
    description: 'Complete and rapid turnover services for vacation rental properties. Includes restocking essentials, washing linens, sanitizing surfaces, and custom setups to delight every guest.',
    benefits: [
      'Laundering sheets, pillowcases, and bath towels on-site/off-site',
      'Thorough sanitization of all high-touch surfaces (remotes, handles)',
      'Restocking guest essentials (toilet paper, soaps, coffee pods)',
      'Checking for guest damage or forgotten items and reporting instantly',
      'Wiping down interior fridge and detailing kitchen layout',
      'Scent refreshing and staging the home to match marketing photos'
    ],
    baseRate: 160,
    rateUnit: 'starting rate',
    iconName: 'KeyRound'
  },
  {
    id: 'moveinout',
    name: 'Move In / Move Out',
    category: 'residential',
    description: 'Comprehensive transition cleaning to prepare a home or apartment for its next occupant. We restore unoccupied spaces back to as close to their original, pristine walk-through condition as possible.',
    benefits: [
      'Complete deep cleaning inside all kitchen cabinets, drawers, and pantry',
      'Deep scrubbing and sanitizing of heavy-duty ovens and refrigerators',
      'In-depth vacuuming of all carpet edges, vents, and closets',
      'Wiping down all trim, baseboards, closets, and doors',
      'Eliminating residual dust, cobwebs, and odors from unoccupied rooms',
      'Helping maximize security deposit return or real estate listing appeal'
    ],
    baseRate: 199,
    rateUnit: 'starting rate',
    iconName: 'Home'
  },
  {
    id: 'window',
    name: 'Window Clean',
    category: 'exterior',
    description: 'Sparkling clean windows from top to bottom. Streak-free interior and exterior pane detailing incorporating frames, tracks, and mesh screens with high-reach safety equipment.',
    benefits: [
      'Streak-free interior and exterior window pane washing',
      'Detailed scrubbing of window sills, tracks, and frames',
      'Hand-washing and clearing of window screens',
      'Removal of paint oversprint, pollen layers, and hard water stains',
      'Waterproof sealing spray applied to shed rainwater',
      'High-reach ladders and extension poles for multi-story safety'
    ],
    baseRate: 200,
    rateUnit: 'starting rate',
    iconName: 'LayoutGrid'
  },
  {
    id: 'gutter',
    name: 'Gutter Clean',
    category: 'exterior',
    description: 'Thorough clearing of roof gutter networks to prevent clogs, mold, and costly water damage. Downspouts flushed water-tight to guarantee clear flow.',
    benefits: [
      'Manual removal of all pine needles, leaves, dirt, and branches',
      'High-pressure flushing of downspouts to guarantee clear flow',
      'Thorough inspection of gutter fasteners, joints, and alignments',
      'Safe collection and eco-friendly bagging of all leaf debris',
      'Mitigation of ice dam risks and attic dampness during winter',
      'Peace of mind before heavy Michigan rainfall seasons'
    ],
    baseRate: 150,
    rateUnit: 'starting rate',
    iconName: 'Droplets'
  },
  {
    id: 'dryervent',
    name: 'Dryer Vent Cleaning',
    category: 'exterior',
    description: 'Removes compacted lint, debris, and blockages from your dryer duct line. Boosting appliance efficiency, reducing dry times, and eliminating fire risks. Rate is $149 for 1st Floor Vent and $199 for 2nd Floor Vent.',
    benefits: [
      'Professional spinning rotary brushes to pull loose, baked-on lint',
      'Clearout of lint trap housing and connection boots',
      'Rate: $149 for 1st Floor Vent or $199 for 2nd Floor Vent',
      'Dramatically shortens cycle times to save on monthly energy bills',
      'Saves wear-and-tear on dryer motors and heating elements',
      'Mitigates the #1 cause of household residential appliance fires'
    ],
    baseRate: 149,
    rateUnit: '1st floor vent',
    iconName: 'Wind'
  },
  {
    id: 'commercial',
    name: 'Commercial Cleaning',
    category: 'commercial',
    description: 'Comprehensive cleaning designed to keep commercial offices, dental clinics, retail shops, and venues immaculate for employees and guests. Pricing is of high consistency and customized after an on-site walkthrough.',
    benefits: [
      'Sanitization of reception areas, shared work desks, and conference rooms',
      'Daily/weekly disinfection of high-traffic break rooms and restrooms',
      'High-durability vacuuming and professional floor maintenance',
      'Safe electronic-safe dust detailing on computer monitors and equipment',
      'Strict adherence to custom facility schedules and security protocols',
      'Price is determined after walkthrough to establish personalized scopes'
    ],
    baseRate: 0,
    rateUnit: 'walkthrough required',
    iconName: 'Briefcase'
  },
  {
    id: 'softwash',
    name: 'Soft Washing',
    category: 'exterior',
    description: 'Gentle low-pressure cleaning treatment for Homes, Businesses, Satios, Sidewalks, and Driveways. Call for a customized quote to preserve exterior materials safely and melt grime away. Quoted upon request.',
    benefits: [
      'Low-pressure gentle flow cleans vinyl, wood shingle, and stucco siding',
      'Revitalizes dirty concrete patios, entryways, and garden sidewalks',
      'Melts away black algae, moss, vehicle grease, and winter mold sheets',
      'Safe eco-friendly cleansers safeguard landscape foliage, flowers, and turf',
      'Protects roofs, shingle seams, and concrete from high-pressure scarring',
      'Price is quoted upon request to provide custom exterior treatments'
    ],
    baseRate: 0,
    rateUnit: 'quoted upon request',
    iconName: 'Droplets'
  }
];

export const ADDONS: ServiceAddOn[] = [
  {
    id: 'fridge',
    name: 'Inside Refrigerator',
    price: 35,
    description: 'Shelves wiped, drawers detailed, stains removed.',
    iconName: 'Refrigerator'
  },
  {
    id: 'oven',
    name: 'Inside Oven Deep Clean',
    price: 45,
    description: 'Degreasing of interior glass, grates, and heated walls.',
    iconName: 'Flame'
  },
  {
    id: 'cabinets',
    name: 'Inside Cabinet Detailing',
    price: 50,
    description: 'Emptying, wiping, vacuuming crumbs, organizing.',
    iconName: 'Container'
  },
  {
    id: 'basement',
    name: 'Finished Basement',
    price: 60,
    description: 'Add living spaces, stairways, and games room.',
    iconName: 'TrendingDown'
  },
  {
    id: 'laundry',
    name: 'Linen Wash & Dry Loop',
    price: 40,
    description: 'One load washed, dried, folded or re-dressed.',
    iconName: 'Shirt'
  },
  {
    id: 'pethair',
    name: 'Heavy Pet Hair Treatment',
    price: 35,
    description: 'Intense extraction from carpets, upholstery, and crevices.',
    iconName: 'Dog'
  }
];

export const REVIEWS: CustomerReview[] = [
  {
    id: 'rev7',
    name: 'Mary Messinger',
    location: 'Jackson, MI',
    rating: 5,
    date: '1 week ago',
    text: "Jacob and Tom did an extraordinary job removing the mold and rust from the siding on my house. It's back to its original beautiful white! They also removed the mold from my patio, and sidewalk. Jacob and Tom gladly answered all of my questions and put me at ease. I couldn't be happier with Summit Cleaning Services!",
    serviceType: 'Soft Washing & Siding Clean',
    platform: 'google'
  },
  {
    id: 'rev8',
    name: 'A West',
    location: 'Jackson, MI',
    rating: 5,
    date: '2 weeks ago',
    text: "Summit Cleaning Services was amazing! They were so helpful to us as we were trying to get our dad’s house cleaned for him. They did more than a deep clean, they did a bunch of odds & ends we asked of them and the house is cleaner than we have seen it in 30 years. Kayla was especially helpful in making all the arrangements and working with us. She even helped us pack up his stuff so the cleaners could come in! Thank you to all the staff at Summit Cleaning Services. We can’t wait for Dad to come home and see his house now!",
    serviceType: 'Residential Deep Clean',
    platform: 'google'
  },
  {
    id: 'rev9',
    name: 'Kimberly Miller',
    location: 'Brooklyn, MI',
    rating: 5,
    date: '1 month ago',
    text: "We had Summit Cleaning Services (Thomas and Marci) come out and clean the interior log walls of our cabin. I have been having an extremely hard time finding someone who had knowledge of log homes and someone who was willing to tackle this daunting task. Our walls are approx. 8 feet tall with one wall being approx. 20 feet tall. Thomas and his team knew exactly what was needed and took all doubt from our minds. They made us feel so comfortable and walked us through the whole process!\n\nThe communication from them was also top notch!! I received a text from Jackie not long after I had submitted my inquiry. She asked me a couple of questions, and we scheduled the cleaning. After the cleaning, I received another text just touching base to see if we were happy.\n\nAt the end of the day, I would totally recommend and trust this company for any of your cleaning needs. There really isn't anything they don't do!!",
    serviceType: 'Log Cabin Detail Clean',
    platform: 'google'
  },
  {
    id: 'rev10',
    name: 'TJ Smith',
    location: 'Summit Township, MI',
    rating: 5,
    date: '3 days ago',
    text: "Summit Cleaning Services is absolutely top-notch. Not only do they leave every corner of the house spotless, but they also go out of their way to make sure I’m completely satisfied before they leave. They check in about preferences, take extra time on any areas I need help with, and always follow up to make sure the work meets expectations.\n\nIt’s rare to find a company that genuinely cares this much about their customers. Friendly, professional, and thorough—Summit Cleaning sets the bar high. Highly recommend!",
    serviceType: 'Recurring Home Care',
    platform: 'google'
  },
  {
    id: 'rev1',
    name: 'Melissa K.',
    location: 'Summit Township, MI',
    rating: 5,
    date: '3 weeks ago',
    text: 'Absolutely blown away by the Basic Clean recurring service! With three kids and a Golden Retriever, our house gets out of control fast. The team is professional, fast, and pays attention to things on our baseboards that I missed for years. Having them come bi-weekly is the best investment we’ve made.',
    serviceType: 'Basic Clean',
    platform: 'google'
  },
  {
    id: 'rev2',
    name: 'David R.',
    location: 'Grass Lake, MI',
    rating: 5,
    date: '1 month ago',
    text: 'Highly recommend Summit for short-term rental turnovers! We manage two Airbnb cabins here in Grass Lake and cannot afford missed windows or lazy cleaning. They keep sheets pristine, check for damage, restock coffee, and maintain a strict schedule. 5 stars all around!',
    serviceType: 'Short Term Rental / Airbnb',
    platform: 'yelp'
  },
  {
    id: 'rev3',
    name: 'Sarah G.',
    location: 'Spring Arbor, MI',
    rating: 5,
    date: '2 months ago',
    text: 'We hired Summit for a Move In clean on our new historic home. It was full of dust, plaster crumbs, and needed a serious deep scrub. They spent hours cleaning out every cabinet, pantry shelf, and detailing the oven. It looked and smelled so fresh before we unloaded the moving truck. Worth every single penny.',
    serviceType: 'Move In / Move Out',
    platform: 'google'
  },
  {
    id: 'rev4',
    name: 'Marcus T. (Apex Legal)',
    location: 'Downtown Jackson, MI',
    rating: 5,
    date: '2 weeks ago',
    text: 'Summit handles our legal offices twice weekly. They are highly secure, reliable, and do an superb job. Outstanding desk wiping, glass entry door polishing, and thoroughly sanitized restrooms. Perfect for local small business owners looking for spotless consistency.',
    serviceType: 'Commercial Cleaning',
    platform: 'google'
  },
  {
    id: 'rev5',
    name: 'Linda J.',
    location: 'Chelsea, MI',
    rating: 5,
    date: '2 months ago',
    text: 'We had both windows and dryer vents cleaned yesterday. Our dryer cycle went from taking two full runs to drying heavy towels in just 35 minutes! Gutter flushing and window clarity are top-tier. Booking online on their portal was dynamic and they showed up exactly on time.',
    serviceType: 'Dryer Vent & Exterior',
    platform: 'facebook'
  },
  {
    id: 'rev6',
    name: 'James H.',
    location: 'Michigan Center, MI',
    rating: 5,
    date: '3 months ago',
    text: 'I struggle with extreme pet allergies but love dogs. Summit does a specialized pet hair treatment deeply vacuuming and air filtering that keeps my home allergen-free. Extremely friendly crew, solid prices. Highly supportive of local senior discounts too!',
    serviceType: 'Deep Clean',
    platform: 'google'
  }
];

export const FAQS: FAQItem[] = [
  {
    id: 'faq1',
    category: 'booking',
    question: 'HOW DO I BOOK ONLINE?',
    answer: 'To schedule online, all you have to do is fill out some details about what you need, who you are, pick a date/time and wait for a confirmation to arrive.'
  },
  {
    id: 'faq2',
    category: 'safety',
    question: 'CAN I TRUST MY CLEANER?',
    answer: 'All of our cleaners are heavily vetted to ensure we only work with high integrity professionals. This makes for a safe and secure experience for all of our clients.'
  },
  {
    id: 'faq4',
    category: 'service',
    question: 'WHO PROVIDES THE SUPPLIES?',
    answer: 'Our cleaners will arrive with their own cleaning supplies, products and equipment, unless there is a specific request for a certain service.'
  },
  {
    id: 'faq6',
    category: 'booking',
    question: 'WHAT HAPPENS IF I NEED TO CANCEL?',
    answer: "We understand that plans can change. If you need to cancel or reschedule your cleaning appointment, please let us know as soon as possible. Here's how we handle changes:\n\nRescheduling: We’re happy to help reschedule your clean to a more convenient time. Simply contact us, and we'll arrange a new appointment date and time.\n\nCancellations: You can cancel your appointment without any fees up to 24 hours before the scheduled time.\n\nLast-Minute Cancellations: If you cancel within 24 hours of your booking, there is a $50 cancellation fee. However, if you decide to reschedule later, this fee will be credited towards your next cleaning service."
  },
  {
    id: 'faq7',
    category: 'booking',
    question: 'WHEN WILL I GET CHARGED?',
    answer: 'You will be charged on the same day after the completion of your clean. We do guarantee our services. All feedback is appreciated!'
  }
];

export const SERVICE_AREAS = [
  { city: 'Jackson', zip: '49201', county: 'Jackson' },
  { city: 'Jackson', zip: '49202', county: 'Jackson' },
  { city: 'Jackson', zip: '49203', county: 'Jackson' },
  { city: 'Jackson', zip: '49204', county: 'Jackson' },
  { city: 'Michigan Center', zip: '49254', county: 'Jackson' },
  { city: 'Albion', zip: '49224', county: 'Calhoun' },
  { city: 'Brooklyn', zip: '49230', county: 'Jackson' },
  { city: 'Grass Lake', zip: '49240', county: 'Jackson' },
  { city: 'Parma', zip: '49269', county: 'Jackson' },
  { city: 'Spring Arbor', zip: '49283', county: 'Jackson' },
  { city: 'Horton', zip: '49246', county: 'Jackson' },
  { city: 'Springport', zip: '49284', county: 'Jackson' },
  { city: 'Concord', zip: '49237', county: 'Jackson' },
  { city: 'Rives Junction', zip: '49277', county: 'Jackson' },
  { city: 'Cement City', zip: '49233', county: 'Jackson' },
  { city: 'Hanover', zip: '49241', county: 'Jackson' },
  { city: 'Clarklake', zip: '49234', county: 'Jackson' },
  { city: 'Pulaski', zip: '49272', county: 'Jackson' },
  { city: 'Munith', zip: '49259', county: 'Jackson' },
  { city: 'Onsted', zip: '49264', county: 'Lenawee' },
  { city: 'Napoleon', zip: '49261', county: 'Jackson' },
  { city: 'Norvell', zip: '49263', county: 'Jackson' },
  { city: 'Grand Rapids Area', zip: '49521', county: 'Kent' },
  { city: 'Waterloo', zip: '49287', county: 'Jackson' },
  { city: 'Stockbridge', zip: '49281', county: 'Ingham' },
  { city: 'Plymouth', zip: '48170', county: 'Wayne' },
  { city: 'Hillsdale', zip: '49245', county: 'Hillsdale' },
  { city: 'Leslie', zip: '49252', county: 'Ingham' },
  { city: 'Jonesville', zip: '49250', county: 'Hillsdale' },
  { city: 'Chelsea', zip: '48118', county: 'Washtenaw' },
  { city: 'Jerome', zip: '49249', county: 'Hillsdale' },
  { city: 'Hillsdale', zip: '49242', county: 'Hillsdale' },
  { city: 'Litchfield', zip: '49253', county: 'Hillsdale' },
  { city: 'Addison', zip: '49220', county: 'Lenawee' },
  { city: 'Pleasant Lake', zip: '49265', county: 'Jackson' },
  { city: 'Ann Arbor', zip: '48104', county: 'Washtenaw' }
];

export const COMPANY_CONTACT = {
  email: 'Support@SummitCleaning.Services',
  bookingUrl: 'https://summitcleaningservices.bookingkoala.com/booknow',
  giftCardUrl: 'https://summitcleaningservices.bookingkoala.com/gift-card',
  phone: '517-888-0019', // Verified official Jackson local phone number (517) 888-0019
  socials: {
    facebook: 'https://facebook.com/summitcleaning.services',
    google: 'https://share.google/FMkgaDueU6XXmy0Gj', // Official Google My Business Review link
    instagram: 'https://instagram.com/summitcleaning.services'
  }
};
