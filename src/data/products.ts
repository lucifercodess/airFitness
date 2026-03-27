import td1 from '../assets/td1.jpg'
import bk1 from '../assets/bk1.jpg'
import bk2 from '../assets/bk2.jpg'
import st1 from '../assets/st1.jpg'
import st2 from '../assets/st2.jpg'

export type ProductSectionId = 'cardio' | 'strength'

/** Grid card — optional slug/image for accessories-only rows */
export type ProductCard = {
  slug?: string
  title: string
  code: string
  tag: string
  image?: string
}

export type ProductDetail = Omit<ProductCard, 'slug' | 'image'> & {
  slug: string
  image: string
  section: ProductSectionId
  shortDescription: string
  description: string
  highlights: string[]
  specs: { label: string; value: string }[]
}

export const products: ProductDetail[] = [
  {
    slug: 'vortex-td900-pro',
    title: 'Vortex TD900 Pro',
    code: 'TD 900',
    tag: 'Treadmill',
    image: td1,
    section: 'cardio',
    shortDescription: 'AC motorised deck built for daily club traffic and home studios.',
    description:
      'The Vortex TD900 Pro pairs a quiet AC motor with a cushioned running deck and quick-touch incline. Use it for steady-state runs, intervals, or rehab-style walking — the console keeps pace presets handy so members spend less time tapping and more time moving.',
    highlights: [
      'Low-noise AC motor suitable for apartments and boutique studios',
      'Multi-layer shock deck to reduce joint impact',
      'Preset programs for fat burn, hill climbs, and heart-rate zones',
      'Fold-assist frame for floor space when sessions end',
    ],
    specs: [
      { label: 'Motor', value: '3.0 HP AC continuous' },
      { label: 'Speed range', value: '1–18 km/h' },
      { label: 'Incline', value: '0–15 levels' },
      { label: 'Running area', value: '~125 × 45 cm (typical)' },
      { label: 'Max user weight', value: '~120 kg (demo rating)' },
      { label: 'Warranty', value: 'Demo — confirm with showroom' },
    ],
  },
  {
    slug: 'aerospin-s2',
    title: 'AeroSpin S2',
    code: 'BK 200',
    tag: 'Spin bike',
    image: bk1,
    section: 'cardio',
    shortDescription: 'Magnetic resistance spin bike with a heavy flywheel feel.',
    description:
      'AeroSpin S2 is tuned for rhythm rides and HIIT sprints. The magnetic resistance system stays smooth at high cadence, and the saddle plus handlebars adjust quickly so different riders can share the same bike between classes.',
    highlights: [
      'Magnetic resistance with stepless control',
      'Heavy flywheel for road-bike momentum',
      'Dual-sided pedals (toe cage + SPD-compatible on demo)',
      'Compact footprint for studio rows',
    ],
    specs: [
      { label: 'Resistance', value: 'Magnetic, stepless' },
      { label: 'Flywheel', value: '~18–20 kg class' },
      { label: 'Drive', value: 'Belt drive (quiet)' },
      { label: 'Adjustments', value: 'Seat + handlebar 4-way' },
      { label: 'Max user weight', value: '~125 kg (demo rating)' },
      { label: 'Warranty', value: 'Demo — confirm with showroom' },
    ],
  },
  {
    slug: 'storm-air-assault',
    title: 'Storm Air Assault',
    code: 'BK 880',
    tag: 'Air bike',
    image: bk2,
    section: 'cardio',
    description:
      'Air resistance scales automatically with effort — the harder you push, the more it pushes back. Ideal for conditioning finishers, EMOMs, and full-body intervals without fiddling with knobs mid-session.',
    shortDescription: 'Air resistance bike for full-body conditioning and intervals.',
    highlights: [
      'Unlimited resistance driven by air fan',
      'Moving arms for upper-body engagement',
      'Stable base for out-of-saddle sprints',
      'Simple console for time, distance, and intervals',
    ],
    specs: [
      { label: 'Resistance', value: 'Air (effort-based)' },
      { label: 'Arms', value: 'Synchronised moving handles' },
      { label: 'Seat', value: 'Height adjustable' },
      { label: 'Console', value: 'Time / distance / intervals (demo)' },
      { label: 'Max user weight', value: '~135 kg (demo rating)' },
      { label: 'Warranty', value: 'Demo — confirm with showroom' },
    ],
  },
  {
    slug: 'galaxy-apex-bench',
    title: 'Galaxy Apex Bench',
    code: 'A 3037',
    tag: 'Bench',
    image: st1,
    section: 'strength',
    shortDescription: 'Adjustable bench for press, row, and incline work.',
    description:
      'Apex Bench is built for strength floors that need one bench to cover flat, incline, and decline positions. Dense padding and a wide foot base keep lifters stable when loads creep up.',
    highlights: [
      'Multiple backrest angles for pressing variations',
      'Dense foam padding with grippy upholstery',
      'Transport wheels for quick floor layout changes',
      'Bolt-down optional for permanent racks',
    ],
    specs: [
      { label: 'Positions', value: 'Flat / incline / decline (demo)' },
      { label: 'Frame', value: 'Steel, powder-coated' },
      { label: 'Padding', value: 'High-density foam' },
      { label: 'Weight capacity', value: '~350 kg (demo rating)' },
      { label: 'Dimensions', value: 'See showroom for exact footprint' },
      { label: 'Warranty', value: 'Demo — confirm with showroom' },
    ],
  },
  {
    slug: 'titan-plate-rack',
    title: 'Titan Plate Rack',
    code: 'A 3055',
    tag: 'Rack',
    image: st2,
    section: 'strength',
    shortDescription: 'Vertical storage for plates and bar organisation.',
    description:
      'Titan keeps bumpers and steel plates off the floor and within arm’s reach. The tree layout suits busy racks where multiple athletes cycle through sets — fewer trips, less clutter, safer floor space.',
    highlights: [
      'Multiple horns for Olympic plates',
      'Stable base with rubber feet',
      'Compact footprint next to squat racks',
      'Finished welds for commercial wear',
    ],
    specs: [
      { label: 'Storage', value: '6–8 horns (demo layout)' },
      { label: 'Plate bore', value: '50 mm Olympic' },
      { label: 'Finish', value: 'Powder coat' },
      { label: 'Footprint', value: 'See showroom for exact size' },
      { label: 'Weight capacity', value: '~400 kg total (demo rating)' },
      { label: 'Warranty', value: 'Demo — confirm with showroom' },
    ],
  },
]

export function getProductBySlug(slug: string): ProductDetail | undefined {
  return products.find((p) => p.slug === slug)
}

export function getProductsBySection(section: ProductSectionId): ProductDetail[] {
  return products.filter((p) => p.section === section)
}
