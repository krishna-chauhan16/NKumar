export type Brand =
  | 'VIP'
  | 'Lavie'
  | 'Baggit'
  | 'Kamiliant'
  | 'N Kumar Originals'

export type Category =
  | 'Travel Bags & Trolleys'
  | 'Backpacks'
  | 'Handbags'
  | 'Wallets'
  | 'School Bags'
  | 'Office Bags'
  | 'Duffle Bags'

export type Product = {
  id: string
  slug: string
  name: string
  brand: Brand
  category: Category
  price: number
  mrp: number
  rating: number
  reviews: number
  image: string
  colors: string[]
  badge?: string
  bestSeller?: boolean
  newArrival?: boolean
  description: string
}

export const categories: { name: Category; image: string; blurb: string }[] = [
  {
    name: 'Travel Bags & Trolleys',
    image: '/products/trolley-red.png',
    blurb: 'Cabin & check-in ready',
  },
  {
    name: 'Backpacks',
    image: '/products/backpack-tan.png',
    blurb: 'Everyday & laptop packs',
  },
  {
    name: 'Handbags',
    image: '/products/handbag-brown.png',
    blurb: 'Elegant everyday carry',
  },
  {
    name: 'Wallets',
    image: '/products/wallet-brown.png',
    blurb: 'Leather essentials',
  },
  {
    name: 'School Bags',
    image: '/products/school-teal.png',
    blurb: 'Sturdy & spacious',
  },
  {
    name: 'Office Bags',
    image: '/products/office-black.png',
    blurb: 'Professional & sleek',
  },
  {
    name: 'Duffle Bags',
    image: '/products/duffle-olive.png',
    blurb: 'Gym & weekend gear',
  },
]

export const brands: {
  name: Brand
  tagline: string
}[] = [
  { name: 'VIP', tagline: 'Trusted luggage' },
  { name: 'Lavie', tagline: 'Chic handbags' },
  { name: 'Baggit', tagline: 'Vegan & vibrant' },
  { name: 'Kamiliant', tagline: 'Smart travel' },
  { name: 'N Kumar Originals', tagline: 'Made in-house' },
]

export const products: Product[] = [
  {
    id: '1',
    slug: 'vip-skybird-cabin-trolley',
    name: 'Skybird 55cm Cabin Trolley',
    brand: 'VIP',
    category: 'Travel Bags & Trolleys',
    price: 3499,
    mrp: 6999,
    rating: 4.6,
    reviews: 214,
    image: '/products/trolley-red.png',
    colors: ['#B03A2E', '#1F2937', '#2E4053'],
    badge: '50% OFF',
    bestSeller: true,
    description:
      'Lightweight polycarbonate hard-shell cabin trolley with 360° spinner wheels, a TSA-friendly frame and a roomy interior with compression straps. Perfect for weekend getaways and carry-on travel.',
  },
  {
    id: '2',
    slug: 'nkumar-heritage-leather-backpack',
    name: 'Heritage Full-Grain Leather Backpack',
    brand: 'N Kumar Originals',
    category: 'Backpacks',
    price: 2799,
    mrp: 4299,
    rating: 4.8,
    reviews: 96,
    image: '/products/backpack-tan.png',
    colors: ['#8D6E63', '#3E2723', '#1F1B16'],
    badge: 'In-house',
    newArrival: true,
    bestSeller: true,
    description:
      'Hand-finished full-grain leather backpack crafted in our own workshop. Padded 15" laptop sleeve, brass hardware and a timeless silhouette that ages beautifully.',
  },
  {
    id: '3',
    slug: 'lavie-blossom-satchel-handbag',
    name: 'Blossom Structured Satchel',
    brand: 'Lavie',
    category: 'Handbags',
    price: 1899,
    mrp: 3499,
    rating: 4.5,
    reviews: 173,
    image: '/products/handbag-brown.png',
    colors: ['#6E4B3A', '#C9A227', '#2E2E2E'],
    badge: 'New',
    newArrival: true,
    description:
      'A structured satchel with a detachable sling strap, gold-tone accents and a spacious lined interior. The everyday handbag that dresses up or down effortlessly.',
  },
  {
    id: '4',
    slug: 'nkumar-classic-bifold-wallet',
    name: 'Classic Bifold Leather Wallet',
    brand: 'N Kumar Originals',
    category: 'Wallets',
    price: 899,
    mrp: 1499,
    rating: 4.7,
    reviews: 320,
    image: '/products/wallet-brown.png',
    colors: ['#3E2723', '#8D6E63', '#1F1B16'],
    bestSeller: true,
    description:
      'Slim bifold wallet in vegetable-tanned leather with RFID-blocking protection, six card slots and a full-length note compartment. Made in-house to last.',
  },
  {
    id: '5',
    slug: 'baggit-junior-school-bag',
    name: 'Junior Ergo School Bag',
    brand: 'Baggit',
    category: 'School Bags',
    price: 1299,
    mrp: 1999,
    rating: 4.4,
    reviews: 142,
    image: '/products/school-teal.png',
    colors: ['#1B6B6B', '#B03A2E', '#2E4053'],
    badge: '35% OFF',
    description:
      'Vibrant, water-resistant school bag with an ergonomic padded back, multiple compartments and reflective strips for safety. Built for busy school days.',
  },
  {
    id: '6',
    slug: 'kamiliant-executive-office-bag',
    name: 'Executive Slim Office Bag',
    brand: 'Kamiliant',
    category: 'Office Bags',
    price: 2199,
    mrp: 3799,
    rating: 4.6,
    reviews: 88,
    image: '/products/office-black.png',
    colors: ['#1F1B16', '#3E2723', '#2E4053'],
    newArrival: true,
    description:
      'A sleek professional messenger with a dedicated laptop compartment, organiser panel and a trolley pass-through sleeve for seamless commuting.',
  },
  {
    id: '7',
    slug: 'vip-voyager-duffle',
    name: 'Voyager 60L Travel Duffle',
    brand: 'VIP',
    category: 'Duffle Bags',
    price: 1599,
    mrp: 2999,
    rating: 4.5,
    reviews: 119,
    image: '/products/duffle-olive.png',
    colors: ['#4B5320', '#1F1B16', '#2E4053'],
    badge: '46% OFF',
    bestSeller: true,
    description:
      'Spacious 60L duffle with a shoe compartment, adjustable shoulder strap and durable water-resistant fabric. Your ideal gym and weekend companion.',
  },
  {
    id: '8',
    slug: 'kamiliant-harbour-checkin-trolley',
    name: 'Harbour 68cm Check-in Trolley',
    brand: 'Kamiliant',
    category: 'Travel Bags & Trolleys',
    price: 4299,
    mrp: 7999,
    rating: 4.7,
    reviews: 156,
    image: '/products/trolley-blue.png',
    colors: ['#2E4053', '#B03A2E', '#1F1B16'],
    badge: '46% OFF',
    newArrival: true,
    description:
      'Durable check-in trolley with expandable capacity, dual spinner wheels and a scratch-resistant textured shell. Engineered for long-haul journeys.',
  },
  {
    id: '9',
    slug: 'lavie-metro-laptop-backpack',
    name: 'Metro Anti-Theft Laptop Backpack',
    brand: 'Lavie',
    category: 'Backpacks',
    price: 1699,
    mrp: 2799,
    rating: 4.4,
    reviews: 201,
    image: '/products/backpack-black.png',
    colors: ['#1F1B16', '#2E4053', '#8D6E63'],
    description:
      'Modern anti-theft backpack with hidden zippers, a USB charging port and a padded laptop bay. Sleek city styling meets everyday function.',
  },
  {
    id: '10',
    slug: 'baggit-aria-tote-handbag',
    name: 'Aria Everyday Tote',
    brand: 'Baggit',
    category: 'Handbags',
    price: 1499,
    mrp: 2499,
    rating: 4.3,
    reviews: 134,
    image: '/products/handbag-mustard.png',
    colors: ['#C9A227', '#6E4B3A', '#2E2E2E'],
    badge: 'Vegan',
    newArrival: true,
    description:
      'Roomy vegan-leather tote with a magnetic closure, internal zip pocket and comfortable shoulder straps. A cheerful pop of colour for daily carry.',
  },
  {
    id: '11',
    slug: 'nkumar-weekender-leather-duffle',
    name: 'Weekender Leather Duffle',
    brand: 'N Kumar Originals',
    category: 'Duffle Bags',
    price: 3999,
    mrp: 6499,
    rating: 4.9,
    reviews: 64,
    image: '/products/duffle-leather.png',
    colors: ['#8D6E63', '#3E2723', '#1F1B16'],
    badge: 'In-house',
    bestSeller: true,
    description:
      'Premium full-grain leather weekender crafted in our workshop, with antique brass hardware, a canvas-lined interior and a detachable shoulder strap.',
  },
  {
    id: '12',
    slug: 'vip-scholar-school-backpack',
    name: 'Scholar Water-Resistant School Backpack',
    brand: 'VIP',
    category: 'School Bags',
    price: 1099,
    mrp: 1899,
    rating: 4.5,
    reviews: 178,
    image: '/products/school-blue.png',
    colors: ['#2E4053', '#1B6B6B', '#B03A2E'],
    badge: '42% OFF',
    description:
      'Lightweight yet tough school backpack with a padded laptop sleeve, breathable back panel and plenty of pockets to keep books and gear organised.',
  },
]

export function formatPrice(value: number) {
  return `\u20B9${value.toLocaleString('en-IN')}`
}

export function discountPercent(price: number, mrp: number) {
  return Math.round(((mrp - price) / mrp) * 100)
}

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug)
}
