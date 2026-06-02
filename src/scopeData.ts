/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ChecklistGroup {
  room: string;
  items: string[];
}

export interface DetailedServiceScope {
  id: string;
  name: string;
  subtitle?: string;
  hasBasicInclusions?: boolean;
  introText?: string;
  groups?: ChecklistGroup[];
  points?: string[]; // For single-level rich detail services (e.g. Window, Gutter, Dryer, Softwash)
  paragraphs?: string[];
  callToActionLabel?: string;
}

export const BASIC_SCOPES: ChecklistGroup[] = [
  {
    room: 'Kitchen',
    items: [
      'Empty Trash',
      'Inside Microwave',
      'Glass Surfaces',
      'Mirrors',
      'Stovetop and Countertops',
      'Exterior of Appliances',
      'Backsplash',
      'Sink',
      'Sweep and Mop Floors',
      'Outside of Stove Hood',
      'Shelves',
      'Outside of Trash Can'
    ]
  },
  {
    room: 'Bedrooms',
    items: [
      'Sweep Floors',
      'Make Beds',
      'Mirrors',
      'Shelves',
      'Empty Trash',
      'Mop Floors',
      'Light Dusting of Furniture',
      'Vacuum Floors'
    ]
  },
  {
    room: 'Living Room',
    items: [
      'Glass Surfaces',
      'Empty Trash',
      'Mirrors',
      'Shelves',
      'Mop Floor',
      'Light Dusting of Furniture',
      'Vacuum Floors & Rugs'
    ]
  },
  {
    room: 'Laundry Room',
    items: [
      'Outside of Appliances',
      'Glass Surfaces',
      'Empty Trash',
      'Sinks',
      'Sweep Floors',
      'Counters',
      'Light Dusting of Furniture',
      'Mop Floor',
      'Mirrors',
      'Shelves',
      'Vacuum Rugs'
    ]
  },
  {
    room: 'Bathrooms',
    items: [
      'Shower',
      'Tub',
      'Polish Faucets',
      'Mirrors',
      'Empty Trash',
      'Toilets',
      'Glass Surfaces',
      'Sweep Floors',
      'Counters',
      'Shelves',
      'Mop Floors',
      'Sink'
    ]
  },
  {
    room: 'Dining Room',
    items: [
      'Glass Surfaces',
      'Empty Trash',
      'Mirrors',
      'Shelves',
      'Mop Floor',
      'Light Dusting of Furniture',
      'Vacuum Floors & Rugs'
    ]
  }
];

export const DEEP_SCOPES: ChecklistGroup[] = [
  {
    room: 'Dining Room',
    items: [
      'Thorough Dusting of Furniture',
      'Window Blinds',
      'Baseboards',
      'Ceiling Fans',
      'Cobwebs'
    ]
  },
  {
    room: 'Laundry Room',
    items: [
      'Cobwebs',
      'Window Blinds',
      'Baseboards'
    ]
  },
  {
    room: 'Bedrooms',
    items: [
      'Thorough Dusting of Furniture',
      'Window Blinds',
      'Baseboards',
      'Ceiling Fans',
      'Cobwebs'
    ]
  },
  {
    room: 'Bathrooms',
    items: [
      'Cobwebs',
      'Window Blinds',
      'Baseboards'
    ]
  },
  {
    room: 'Kitchen',
    items: [
      'Cobwebs',
      'Thorough Dusting of Furniture',
      'Window Blinds',
      'Baseboards',
      'Ceiling Fans',
      'Polish Metal Appliances (Faucet, Fridge, Dishwasher, etc.)'
    ]
  },
  {
    room: 'Living Room',
    items: [
      'Thorough Dusting of Furniture',
      'Window Blinds',
      'Baseboards',
      'Ceiling Fans',
      'Cobwebs'
    ]
  }
];

export const RENTAL_SCOPES: ChecklistGroup[] = [
  {
    room: 'Kitchen',
    items: [
      'Baker’s Rack & Shelves',
      'Inside/Outside of Cabinets & Drawers',
      'Ledges',
      'Windows, Windowsills & Blinds',
      'Inside/Outside of Oven',
      'Baseboards',
      'Polish Metal Appliances (Faucet, Dishwasher, etc.)',
      'Ceiling Fans and Light Fixtures',
      'Cobwebs',
      'Doors & Door Frames',
      'Pantry Floor & Door',
      'Inside/Outside of Refrigerator'
    ]
  },
  {
    room: 'Bedrooms',
    items: [
      'Inside/Outside of Cabinets & Drawers',
      'Ledges',
      'Window Blinds',
      'Baseboards',
      'Doors',
      'Ceiling Fans',
      'Cobwebs',
      'Light Fixtures'
    ]
  },
  {
    room: 'Laundry Room',
    items: [
      'Ledges',
      'Window Blinds',
      'Baseboards',
      'Doors',
      'Cobwebs',
      'Light Fixtures'
    ]
  },
  {
    room: 'Dining Room',
    items: [
      'Ledges',
      'Vacuum Floors',
      'Baseboards',
      'Doors',
      'Ceiling Fans',
      'Cobwebs',
      'Light Fixtures'
    ]
  },
  {
    room: 'Living Room',
    items: [
      'Ledges',
      'Vacuum Floors',
      'Baseboards',
      'Doors',
      'Ceiling Fans',
      'Cobwebs',
      'Light Fixtures'
    ]
  },
  {
    room: 'Bathrooms',
    items: [
      'Air Vents',
      'Ledges',
      'Window Blinds',
      'Baseboards',
      'Metal & Glassware',
      'Doors',
      'Outside of Cabinets & Drawers',
      'Cobwebs',
      'Light Fixtures'
    ]
  }
];

export const MOVEIO_SCOPES: ChecklistGroup[] = [
  {
    room: 'Bedrooms',
    items: [
      'Inside/Outside of Cabinets & Drawers',
      'Ledges',
      'Window Blinds',
      'Baseboards',
      'Doors',
      'Ceiling Fans',
      'Cobwebs',
      'Light Fixtures'
    ]
  },
  {
    room: 'Living Room',
    items: [
      'Ledges',
      'Vacuum Floors',
      'Baseboards',
      'Doors',
      'Ceiling Fans',
      'Cobwebs',
      'Light Fixtures'
    ]
  },
  {
    room: 'Laundry Room',
    items: [
      'Ledges',
      'Window Blinds',
      'Baseboards',
      'Doors',
      'Cobwebs',
      'Light Fixtures'
    ]
  },
  {
    room: 'Kitchen',
    items: [
      'Baker’s Rack & Shelves',
      'Inside/Outside of Cabinets & Drawers',
      'Ledges',
      'Windows, Windowsills & Blinds',
      'Inside/Outside of Oven',
      'Baseboards',
      'Polish Metal Appliances (Faucet, Dishwasher, etc.)',
      'Ceiling Fans and Light Fixtures',
      'Cobwebs',
      'Doors & Door Frames',
      'Pantry Floor & Door',
      'Top of Refrigerator'
    ]
  },
  {
    room: 'Bathrooms',
    items: [
      'Air Vents',
      'Ledges',
      'Window Blinds',
      'Baseboards',
      'Metal & Glassware',
      'Doors',
      'Outside of Cabinets & Drawers',
      'Cobwebs',
      'Light Fixtures'
    ]
  },
  {
    room: 'Dining Room',
    items: [
      'Ledges',
      'Vacuum Floors',
      'Baseboards',
      'Doors',
      'Ceiling Fans',
      'Cobwebs',
      'Light Fixtures'
    ]
  }
];

export const DETAILED_SCOPES_DATA: DetailedServiceScope[] = [
  {
    id: 'basic',
    name: 'Basic Clean Package',
    subtitle: 'Standard Maintenance Care',
    introText: 'Sparkling new home maintenance routine! Choose the bed/bath size and lock in standard upkeep clean of everyday living areas:',
    hasBasicInclusions: false,
    groups: BASIC_SCOPES
  },
  {
    id: 'deep',
    name: 'Deep Clean Package',
    subtitle: 'High-Detail Restoration',
    introText: 'Our deep clean is incredibly thorough, designed to reset the baseline of house hygiene. Includes everything in our Basic Clean, PLUS these premium details:',
    hasBasicInclusions: true,
    groups: DEEP_SCOPES
  },
  {
    id: 'rental',
    name: 'Short Term Rental / Airbnb Package',
    subtitle: 'Turnkey Hospitality Prep',
    introText: 'Includes the entire checklist of our Basic Clean, PLUS hospitality-focused sanitization, guest layout styling, and structural detailing. This package also includes the laundering and restocking of linens, towels, and other guest necessities.',
    hasBasicInclusions: true,
    groups: RENTAL_SCOPES
  },
  {
    id: 'moveinout',
    name: 'Move In / Move Out Package',
    subtitle: 'Total Transition Scrubdown',
    introText: 'Includes everything in our Basic Clean, along with these key deep extras to maximize deposit returns or attract home listings in unoccupied spaces:',
    hasBasicInclusions: true,
    groups: MOVEIO_SCOPES
  },
  {
    id: 'commercial',
    name: 'Commercial Cleaning',
    subtitle: 'Tailored Business Solutions',
    introText: 'Maintaining a clean and inviting commercial space is crucial for your business. We offer comprehensive solutions tailored to workplaces, workspaces, medical/dental centers, apartments, new builds, restaurants, venues, and more with a highly structured custom checklist.',
    points: [
      'Dedicated Cleaning Professional: Enjoy the consistency of a dedicated cleaner assigned to your premises, preventing variance in standards.',
      'Flexible Scheduling: Daily, weekly, bi-weekly, monthly, quarterly, or seasonal deep cleans adapted to your business flow.',
      'Comprehensive Scope: Spotless desks, reception layouts, sanitized employee breakrooms, heavy floor maintenance, and computer micro-dusting.',
      'Consistent, High-Grade Quality: Meticulous attention to safety sheets, facility access, and supply cabinet stock (liners, soap, paper sheets).',
      'Hassle-Free Direct Flow: Straightforward process from walk-through assessment to transparent customized corporate agreements.'
    ],
    callToActionLabel: 'Call (517) 888-0019 For Walkthrough'
  },
  {
    id: 'window',
    name: 'Window Cleaning Services',
    subtitle: 'Crystal Clear Exterior Clarity',
    introText: 'Brighten your Home or Business with professional care in Jackson County and surrounding areas. Our mechanics cover streak-free interior/exterior panes detailing frameworks, frames, sills, and mesh screens.',
    points: [
      'Residential & Commercial: Individually styled schedules reflecting home frames up to office building systems.',
      'Interior & Exterior Detailing: Complete inside/outside glass polishing, restoring natural sunlight and ambient indoor warmth.',
      'Traditional Squeegee Hand Washing: Highly trained technicians utilizing specialized scrapers and professional streakless blends.',
      'Advanced Water Fed Pole System: State-of-the-art Xero purified water kit to safely wash high windows up to 40 feet high without ladders.',
      'Sills, Tracks & Screen Scrubbing: Complete removal of historic spiderwebs, pollen buildup, frame grime, and hard water residue.'
    ],
    callToActionLabel: 'Schedule A Quote: (517) 888-0019'
  },
  {
    id: 'gutter',
    name: 'Gutter Cleaning Services',
    subtitle: 'Roofline and Foundation Protection',
    introText: 'Keep your home protected. We clear leaf and branch blockages, ensuring properly functioning roof drainage systems to mitigate water damages, mold growths, and pest nesting grounds.',
    points: [
      'Comprehensive Debris Removal: Clear pine needles, heavy autumn leaves, silt, and twigs from all roof gutter profiles.',
      'Downspout Flushing: Complete water-pressure flushing of all vertical lines to ensure verified flow from roof to drains.',
      'Integrity Checks: Inspection of gutter alignments, joints, spikes, and brackets for structural sagging or leaks.',
      'Seasonal Clean Plans: Autumn leaf-shed preparation and spring post-thaw clear out for year-round peace of mind.',
      'Safety First: Highly trained technicians using dedicated stand-offs, ladder safety brackets, and specialized collection bags.'
    ],
    callToActionLabel: 'Call To Schedule: (517) 888-0019'
  },
  {
    id: 'dryervent',
    name: 'Dryer Vent Cleaning',
    subtitle: 'Prevent Fires & Boost Efficiency',
    introText: 'Removes compacted exhaust lint and nests. Dryer lint is a leading cause of home fires (National Fire Protection Association reports dryers are responsible for 92% of appliance fires!). Boost efficiency, save electricity, and protect your home.',
    points: [
      'Camera Walkthrough: Diagnostic HD camera insertion to assess obstructions, pipe disconnected couplings, or pest blockage.',
      'High-Power Spinning Detonation: Specialized spinning rotary brushes and heavy pull vacuum cleanout traps all lint safely.',
      'Vent Line Sweep: Thorough scour from connection boot to roof-line or exterior side-wall vent dampers.',
      'Efficiency Testing: Post-clean cycle verification to guarantee swift airflow, cooler drying temp, and shorter run times.',
      'Full Cleanup: Sucking up all released soot or lint, leaving your laundry floor perfectly tidy and reassembled safely.'
    ],
    callToActionLabel: 'Schedule Service: (517) 888-0019'
  },
  {
    id: 'softwash',
    name: 'Soft Washing Services',
    subtitle: 'Gentle Low-Pressure Exterior Revitalization',
    introText: 'Add elite curb appeal without high-pressure cracks! Our specialized soft wash system cleans delicate home exteriors, commercial brick, shingles, and patios safely and effectively using powerful chemical mildew blockades.',
    points: [
      'Homes & Businesses: Low-pressure gentle soap flow cleans residential siding, metal cladding, stucco, and wood shingles.',
      'Sidewalks & Driveways: Melts oil spots, rust, dark vehicle marks, and deep concrete weathering from walkways.',
      'Patios & Wood Decking: Revitalizes timber floorboards, composite decking, brick walkways, and pool concrete borders.',
      'Eco-Friendly Formulations: Highly advanced detergents break down mildew, black algae spores, and lichen without damaging lawn grass or garden flowers.',
      'Gentle Low-Pressure System: Safe alternative to aggressive power wash jets, avoiding slate damage, stucco chipping, or water injection leaks.'
    ],
    callToActionLabel: 'Call for a Soft Wash Quote: (517) 888-0019'
  }
];
