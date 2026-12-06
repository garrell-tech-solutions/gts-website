export interface ProjectScreenshot {
  label: string
  src: string
  alt: string
  caption: string
}

export interface Project {
  id: string
  title: string
  kind: string
  description: string
  highlights: string[]
  href: string
  accessNote?: string
  screenshots: ProjectScreenshot[]
}

const projectsData: Project[] = [
  {
    id: 'curbcensus',
    title: 'CurbCensus',
    kind: 'Product',
    description:
      'Live maps and permit compliance for shared scooters and bikes, built for city transportation staff.',
    highlights: [
      'A live map of every listed vehicle, read from each operator’s feed once a minute and filterable by operator, status, vehicle type, and area.',
      'A daily deployment report: each operator’s peak fleet for any day, and how many vehicles were ready when operating hours began.',
      'Each fleet measured against the city’s caps, parking zones, no-ride zones, and operating hours, with every number shown beside its threshold rather than as a pass or fail.',
      'A public dashboard residents can open without signing in.',
      'A city’s ordinance and boundaries are settings, so a new city is a setup rather than a rebuild.',
    ],
    href: 'https://curbcensus.com/',
    screenshots: [
      {
        label: 'Home',
        src: '/static/images/projects/curbcensus-home.webp',
        alt: 'CurbCensus home page: the headline “Shared scooters on your streets, on your terms.” over a photo of parked scooters, with a request-a-demo button and the top of the live map below.',
        caption: 'The home page, written for city transportation staff.',
      },
      {
        label: 'Live map',
        src: '/static/images/projects/curbcensus-live-map.webp',
        alt: 'CurbCensus live map: filters for operator, status, vehicle type, and area beside a street map of 403 vehicles, shaped by operator and colored by status, with service areas and no-ride and no-parking zones outlined.',
        caption: 'The live map, filled from three operators’ public feeds.',
      },
    ],
  },
  {
    id: 'plaza-promo',
    title: 'Plaza Promo',
    kind: 'Product',
    description:
      'Deals from the shops in your local shopping plaza, so you can try every one of them for less.',
    highlights: [
      'One page per plaza, with each shop’s offer and its conditions.',
      'Save a deal on your phone, then scan the shop’s sign at the register.',
      'No account needed.',
      'Starting with shopping plazas in Coral Springs, Florida.',
    ],
    href: 'https://plazapromo.com/',
    screenshots: [
      {
        label: 'Plaza map',
        src: '/static/images/projects/plaza-promo-home.webp',
        alt: 'Plaza Promo home page: a map of Coral Springs with three shopping plazas marked, and a card for each plaza below it.',
        caption: 'The home page maps the plazas that have deals.',
      },
      {
        label: 'A plaza’s deals',
        src: '/static/images/projects/plaza-promo-plaza.webp',
        alt: 'Plaza Promo page for Carolina Springs Plaza, showing a coin laundry’s offer as a coupon with a QR code.',
        caption: 'Each plaza has its own page, with one coupon per shop.',
      },
    ],
  },
  {
    id: 'splitbench',
    title: 'Splitbench',
    kind: 'Product',
    description:
      'Give it any topic. One AI argues for it, the other against, and neither is allowed to back down. A third AI judges who argued it better.',
    highlights: [
      'Two different AI models take opposite sides of your topic.',
      'Step in with your own points after the scheduled rounds.',
      'A third model reads the whole transcript and picks a winner.',
      'The free tier needs no account and no card.',
    ],
    href: 'https://splitbench.com/',
    screenshots: [
      {
        label: 'New debate',
        src: '/static/images/projects/splitbench-home.webp',
        alt: 'Splitbench new debate screen, with a field for the motion and a choice of AI model for each debater and for the judge.',
        caption: 'Setting up a debate: the motion, the two debaters, and the judge.',
      },
    ],
  },
  {
    id: 'callpurity',
    title: 'Callpurity Dashboard',
    kind: 'Client work',
    description:
      'A B2B SaaS platform where businesses manage the phone numbers they call from and see how carriers label them.',
    highlights: [
      'Customers add and remove the phone numbers they own.',
      'A spam or scam verdict for each number, filterable by state and by carrier.',
      'Reports generated automatically and delivered by email.',
      '150+ business customers and 1M+ phone numbers across all 50 states.',
    ],
    href: 'https://app.callpurity.com/',
    accessNote: 'Customer sign-in required',
    screenshots: [
      {
        label: 'Sign-in',
        src: '/static/images/projects/callpurity-sign-in.webp',
        alt: 'Callpurity Dashboard sign-in screen.',
        caption:
          'The dashboard is for Callpurity’s customers, so only the sign-in screen is public.',
      },
    ],
  },
  {
    id: 'aca-client-tracker',
    title: 'ACA Client Tracker',
    kind: 'Workflow tool',
    description:
      'A workflow aid used to audit call center agent paystubs against health insurance client lists.',
    highlights: [
      'Upload an agent paystub and a client export as CSV or Excel files.',
      'Compares the two and lists the differences.',
      'Reads Health Sherpa client reports.',
    ],
    href: 'https://aca-tracker.fly.dev/',
    screenshots: [
      {
        label: 'Upload and compare',
        src: '/static/images/projects/aca-client-tracker.webp',
        alt: 'ACA Client Tracker: upload boxes for an agent paystub and a client report on the left, and a results panel on the right.',
        caption: 'The whole tool is one page: upload two files, read the differences.',
      },
    ],
  },
]

export default projectsData
