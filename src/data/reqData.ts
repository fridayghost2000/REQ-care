import type {
  BranchLocation,
  CustomerRequest,
  EquipmentCategory,
  EquipmentItem,
  NotificationItem,
  ServiceItem,
} from '@/types'

export const REQ_BRAND = {
  appName: 'REQ Care',
  companyName: 'Rehabilitation Equipment Associates',
  shortName: 'REQ',
  tagline: 'Live more independently',
  serviceArea: 'New Hampshire, Massachusetts, and Maine',
  website: 'https://www.reqinc.com/',
  careCreditUrl: 'https://www.reqinc.com/',
  logoUrl: '/images/req/req-logo.webp',
  logoReversedUrl: '/images/req/req-logo-reversed.webp',
  aboutSummary:
    'Rehabilitation Equipment Associates (REQ) was founded over four decades ago by Jan Soderquist, a Rehab Tech Specialist, to address complex positioning and mobility needs. For over three decades, REQ has served patients and families across New Hampshire, Massachusetts, and Maine with complex rehabilitation, home medical equipment, home modifications, rentals, repairs, and medical supply resupply.',
  rentalDisclaimer:
    'Listed rental rates are for private pay customers only; Medicare, Medicaid, and other insurance pricing may vary. A one-time delivery fee applies based on distance from REQ headquarters in Manchester, NH.',
} as const

export const RESUPPLY_CATEGORIES = [
  'Enteral Feeding',
  'Incontinence',
  'Urological',
] as const

export const EQUIPMENT_CATEGORIES: EquipmentCategory[] = [
  'All Equipment',
  'Wheelchairs',
  'Mobility',
  'Bedroom',
  'Patient Lifts',
  'Seating',
  'Daily Living Aids',
]

export const REQ_SERVICES: ServiceItem[] = [
  {
    id: 'complex-rehab',
    title: 'Complex Rehabilitation',
    shortDescription:
      'Pediatric and adult complex rehab equipment tailored by Assistive Technology Professionals.',
    fullDescription:
      'REQ specializes in pediatric and adult complex rehabilitation equipment. Our team of Assistive Technology Professionals (ATPs) works with individuals and families to ensure each piece of equipment is properly fitted, tailored to individual requirements, and supported with ongoing preventative maintenance.',
    highlights: [
      'Pediatric and adult complex rehabilitation',
      'Assistive Technology Professional (ATP) support',
      'Equipment fitting and individual requirements',
      'Ongoing support and preventative maintenance',
    ],
    image: '/images/req/req-services.webp',
    requestType: 'Complex Rehabilitation',
  },
  {
    id: 'home-modifications',
    title: 'Home Modifications',
    shortDescription:
      'Ramps, stairlifts, accessible bathrooms, and ceiling lift systems for safer home living.',
    fullDescription:
      'Maintain safety and independence in your home with accessibility solutions designed around your living space—from outdoor wheelchair ramps and stairlifts to accessible bathroom modifications and ceiling lift systems.',
    highlights: [
      'Wheelchair ramps',
      'Straight and curved stairlifts',
      'Accessible bathrooms and showers',
      'Ceiling lift systems',
      'Accessibility improvements in bedrooms, kitchens and living spaces',
    ],
    image: '/images/req/req-hero-2.webp',
    requestType: 'Home Modification',
  },
  {
    id: 'repairs-maintenance',
    title: 'Repairs & Maintenance',
    shortDescription:
      'Mobility equipment repairs, delivery, installation, setup, and preventative inspections.',
    fullDescription:
      'Keep your mobility and home medical equipment reliable. REQ provides mobility equipment repairs, delivery and installation, equipment setup, and Preventative Maintenance Inspections (PMI).',
    highlights: [
      'Mobility equipment repairs',
      'Delivery and installation',
      'Equipment setup',
      'Preventative Maintenance Inspection (PMI)',
    ],
    image: '/images/req/req-wheelchair-repair.webp',
    requestType: 'Repair / Maintenance',
  },
  {
    id: 'equipment-rentals',
    title: 'Equipment Rentals',
    shortDescription:
      'Short-term mobility scooters, wheelchairs, knee walkers, patient lifts, and hospital beds.',
    fullDescription:
      'Whether recovering at home or traveling in New Hampshire, Massachusetts, or Maine, REQ offers short-term and temporary mobility and home medical equipment rentals.',
    highlights: [
      'Mobility scooters',
      'Manual wheelchairs',
      'Transport wheelchairs',
      'Knee walkers',
      'Patient lifts',
      'Hospital beds',
    ],
    image: '/images/req/req-hero-1.webp',
    requestType: 'Equipment Rental',
  },
  {
    id: 'medical-supply-resupply',
    title: 'Medical Supply Resupply',
    shortDescription:
      'Convenient drop shipping and recurring resupply for essential home medical consumables.',
    fullDescription:
      'REQ offers convenient medical supply drop shipping and recurring resupply requests for enteral feeding, incontinence, and urological supplies.',
    highlights: [
      'Enteral feeding supplies',
      'Incontinence supplies',
      'Urological supplies',
    ],
    image: '/images/req/req-hero-1.webp',
    requestType: 'Medical Supply Resupply',
  },
]

export const REQ_EQUIPMENT: EquipmentItem[] = [
  {
    id: 'pediatric-power-wheelchair',
    name: 'Pediatric Complex Rehab Power Wheelchair',
    category: 'Wheelchairs',
    shortDescription:
      'Individualized pediatric power mobility fitted with ATP support for growing needs.',
    features: [
      'Pediatric and adult complex rehabilitation support',
      'Fitted by Assistive Technology Professionals (ATPs)',
      'Custom seating and positioning integration',
      'Ongoing service and preventative maintenance available',
    ],
    image: '/images/req/req-permobil.png',
    gallery: ['/images/req/req-permobil.png', '/images/req/req-services.webp'],
    isRentable: false,
    isPopular: true,
  },
  {
    id: 'manual-wheelchair',
    name: 'Manual Wheelchairs',
    category: 'Wheelchairs',
    shortDescription:
      'Standard, lightweight, bariatric, and pediatric manual wheelchairs for daily mobility.',
    features: [
      'Available for purchase inquiry or short-term rental',
      'Pediatric, adult, and bariatric options',
      'Individualized fitting and setup support',
    ],
    image: '/images/req/req-hero-3.webp',
    gallery: ['/images/req/req-hero-3.webp', '/images/req/req-hero-1.webp'],
    isRentable: true,
    rentalRateNote: '$50 weekly or $100 monthly (Bariatric: $60 wk / $120 mo)*',
    isPopular: true,
  },
  {
    id: 'power-wheelchair',
    name: 'Power Wheelchairs',
    category: 'Wheelchairs',
    shortDescription:
      'Complex rehab and everyday power wheelchairs configured for indoor and community use.',
    features: [
      'ATP evaluation and individualized fitting',
      'Custom positioning and control options',
      'Supported by REQ repair and maintenance technicians',
    ],
    image: '/images/req/req-hero-1.webp',
    gallery: ['/images/req/req-hero-1.webp', '/images/req/req-permobil.png'],
    isRentable: false,
    isPopular: true,
  },
  {
    id: 'transport-wheelchair',
    name: 'Transport Wheelchairs',
    category: 'Wheelchairs',
    shortDescription:
      'Compact, easy-to-fold companion wheelchairs designed for appointments and travel.',
    features: [
      'Lightweight frame for caregiver transport',
      'Available for short-term rental or purchase inquiry',
    ],
    image: '/images/req/req-services.webp',
    isRentable: true,
    rentalRateNote: '$40 weekly or $80 monthly*',
  },
  {
    id: 'mobility-scooters',
    name: 'Mobility Scooters',
    category: 'Mobility',
    shortDescription:
      'Three- and four-wheel scooters to help maintain independence at home and outdoors.',
    features: [
      'Available for short-term rental or purchase inquiry',
      'Showroom guidance to match daily travel needs',
      'Service and repair support from REQ technicians',
    ],
    image: '/images/req/req-hero-1.webp',
    isRentable: true,
    rentalRateNote: '$125 weekly or $375 monthly*',
    isPopular: true,
  },
  {
    id: 'knee-walkers',
    name: 'Knee Walkers',
    category: 'Mobility',
    shortDescription:
      'Steerable recovery mobility aid for lower-leg injuries and short-term recovery.',
    features: [
      'Available for short-term rental',
      'Supports comfortable non-weight-bearing recovery',
    ],
    image: '/images/req/req-hero-1.webp',
    isRentable: true,
    rentalRateNote: '$50 weekly or $100 monthly*',
  },
  {
    id: 'hospital-beds',
    name: 'Hospital Beds',
    category: 'Bedroom',
    shortDescription:
      'Semi-electric and full-electric home hospital beds for safe, comfortable care.',
    features: [
      'Semi-electric and full-electric options',
      'Available for rental or home care inquiry',
      'Delivery, installation, and setup available',
    ],
    image: '/images/req/req-hero-1.webp',
    isRentable: true,
    rentalRateNote: 'Semi-electric: $200/mo* · Full-electric: $250/mo*',
    isPopular: true,
  },
  {
    id: 'patient-lifts',
    name: 'Patient Lifts & Ceiling Lift Systems',
    category: 'Patient Lifts',
    shortDescription:
      'Manual and power floor lifts, plus overhead ceiling lift systems for safer transfers.',
    features: [
      'Manual and power patient lift options',
      'Overhead ceiling lift systems for home accessibility',
      'Floor lifts available for short-term rental',
    ],
    image: '/images/req/req-bath-safety.webp',
    isRentable: true,
    rentalRateNote: 'Manual: $200/mo* · Power: $350/mo*',
  },
  {
    id: 'seating-positioning',
    name: 'Complex Seating & Positioning',
    category: 'Seating',
    shortDescription:
      'Tailored wheelchair cushions, positioning supports, and elevating leg rests.',
    features: [
      'Individualized positioning assessment with ATPs',
      'Wheelchair cushions and custom back supports',
      'Elevating leg rests available for rental',
    ],
    image: '/images/req/req-services.webp',
    isRentable: false,
  },
  {
    id: 'bath-safety-daily-living',
    name: 'Bath Safety & Daily Living Aids',
    category: 'Daily Living Aids',
    shortDescription:
      'Shower chairs, roll-in shower solutions, lift recliners, and showroom daily living products.',
    features: [
      'Bath safety chairs, walk-in tubs, and accessible shower solutions',
      'Power lift recliners and everyday home care aids',
      'Available to explore in REQ showrooms',
    ],
    image: '/images/req/req-bath-safety.webp',
    gallery: ['/images/req/req-bath-safety.webp', '/images/req/req-hero-1.webp'],
    isRentable: false,
    isPopular: true,
  },
]

export const REQ_LOCATIONS: BranchLocation[] = [
  {
    id: 'manchester-nh',
    city: 'Manchester',
    state: 'New Hampshire',
    address: '1015 Candia Rd, Manchester, NH 03109',
    phone: '603-645-5200',
    isHeadquarters: true,
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=1015+Candia+Rd+Manchester+NH+03109',
  },
  {
    id: 'haverhill-ma',
    city: 'Haverhill',
    state: 'Massachusetts',
    address: '26 Parkridge Rd, Haverhill, MA 01835',
    phone: '978-914-6684',
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=26+Parkridge+Rd+Haverhill+MA+01835',
  },
  {
    id: 'lewiston-me',
    city: 'Lewiston',
    state: 'Maine',
    address: '52 Strawberry Ave, Lewiston, ME 04240',
    phone: '207-333-3638',
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=52+Strawberry+Ave+Lewiston+ME+04240',
  },
]

// Clearly fictional sample customer data for prototype demonstration
export const SAMPLE_CUSTOMER = {
  name: 'Jordan Avery',
  email: 'jordan.avery@example.com',
  phone: '(603) 555-0148',
  cityState: 'Manchester, NH',
  addresses: [
    {
      id: 'addr-1',
      label: 'Home (Sample)',
      street: '142 Maplewood Ave',
      cityStateZip: 'Manchester, NH 03103',
    },
  ],
  myEquipment: [
    {
      id: 'my-eq-1',
      name: 'Manual Wheelchair (Sample)',
      category: 'Wheelchairs',
      note: 'Fitted through Manchester, NH branch',
    },
  ],
  myRentals: [
    {
      id: 'my-rent-1',
      name: 'Knee Walker (Sample)',
      status: 'Active Rental Inquiry',
      note: 'Contact REQ for extension or pickup',
    },
  ],
}

export const INITIAL_DEMO_REQUESTS: CustomerRequest[] = [
  {
    id: 'req-101',
    referenceNumber: 'REQ-2026-1042',
    type: 'Complex Rehabilitation',
    itemName: 'Pediatric Complex Rehab Power Wheelchair',
    description:
      'Looking to schedule an ATP seating and positioning evaluation for updated mobility needs.',
    submittedDate: 'Nov 24, 2026',
    status: 'Assessment Scheduled',
    contactName: 'Jordan Avery',
    contactEmail: 'jordan.avery@example.com',
    contactPhone: '(603) 555-0148',
    cityState: 'Manchester, NH',
    preferredContactMethod: 'Phone',
    preferredTime: 'Morning',
    timeline: [
      {
        status: 'Submitted',
        label: 'Request Submitted',
        description: 'Your request was received by the REQ Care team.',
        timestamp: 'Nov 24, 2026',
        completed: true,
      },
      {
        status: 'Under Review',
        label: 'Under Review',
        description: 'An REQ specialist reviewed your equipment requirements.',
        timestamp: 'Nov 25, 2026',
        completed: true,
      },
      {
        status: 'Assessment Scheduled',
        label: 'Assessment Scheduled',
        description: 'Follow-up evaluation coordinated with our ATP team.',
        timestamp: 'Nov 27, 2026',
        completed: true,
        current: true,
      },
      {
        status: 'Completed',
        label: 'Completed',
        description: 'Equipment fitting and follow-up finalized.',
        completed: false,
      },
    ],
  },
  {
    id: 'req-102',
    referenceNumber: 'REQ-2026-1019',
    type: 'Medical Supply Resupply',
    itemName: 'Enteral Feeding & Incontinence Supplies',
    description: 'Monthly recurring medical supply resupply request.',
    submittedDate: 'Nov 18, 2026',
    status: 'Under Review',
    contactName: 'Jordan Avery',
    contactEmail: 'jordan.avery@example.com',
    contactPhone: '(603) 555-0148',
    cityState: 'Manchester, NH',
    preferredContactMethod: 'Email',
    preferredTime: 'Afternoon',
    timeline: [
      {
        status: 'Submitted',
        label: 'Request Submitted',
        description: 'Resupply request received by REQ.',
        timestamp: 'Nov 18, 2026',
        completed: true,
      },
      {
        status: 'Under Review',
        label: 'Under Review',
        description: 'REQ resupply team is confirming your supply details.',
        timestamp: 'Nov 19, 2026',
        completed: true,
        current: true,
      },
      {
        status: 'Completed',
        label: 'Completed',
        description: 'Resupply order processed.',
        completed: false,
      },
    ],
  },
  {
    id: 'req-103',
    referenceNumber: 'REQ-2026-0984',
    type: 'Repair / Maintenance',
    itemName: 'Wheelchair Preventative Maintenance Inspection (PMI)',
    description: 'Routine inspection and brake adjustment for manual wheelchair.',
    submittedDate: 'Oct 29, 2026',
    status: 'Completed',
    contactName: 'Jordan Avery',
    contactEmail: 'jordan.avery@example.com',
    contactPhone: '(603) 555-0148',
    cityState: 'Manchester, NH',
    preferredContactMethod: 'Phone',
    preferredTime: 'Morning',
    timeline: [
      {
        status: 'Submitted',
        label: 'Request Submitted',
        description: 'Maintenance request received.',
        timestamp: 'Oct 29, 2026',
        completed: true,
      },
      {
        status: 'Scheduled',
        label: 'Service Scheduled',
        description: 'Technician appointment coordinated with customer.',
        timestamp: 'Nov 01, 2026',
        completed: true,
      },
      {
        status: 'Completed',
        label: 'Completed',
        description: 'Preventative maintenance inspection completed.',
        timestamp: 'Nov 03, 2026',
        completed: true,
        current: true,
      },
    ],
  },
]

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'Request Update (Demo)',
    message: 'REQ-2026-1042 status updated to Assessment Scheduled.',
    time: '2h ago',
    unread: true,
    requestId: 'req-101',
  },
  {
    id: 'notif-2',
    title: 'Resupply Request Received (Demo)',
    message: 'REQ-2026-1019 is currently under review by our team.',
    time: '1d ago',
    unread: false,
    requestId: 'req-102',
  },
]
