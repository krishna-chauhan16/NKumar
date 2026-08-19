export type MasterItem = {
  sku: string
  name: string
  brand: string
  category: string
  defaultMrp: number
  defaultPrice: number
  material: string
  capacity: string
  laptopSize: string
  lockType: string
  wheels: string
  waterResistance: string
  warranty: string
  defaultColors: string[]
  badge: string
  description: string
}

export const INITIAL_ITEM_MASTERS: MasterItem[] = [
  {
    sku: 'NK-TR-55',
    name: 'AeroLite 55cm Cabin Spinner Trolley',
    brand: 'N Kumar Originals',
    category: 'Travel Bags & Trolleys',
    defaultMrp: 6999,
    defaultPrice: 3499,
    material: 'Polycarbonate Hard-Shell',
    capacity: '45 Litres (55cm Cabin)',
    laptopSize: 'None',
    lockType: 'TSA Approved Combination Lock',
    wheels: '4-Wheel 360° Silent Spinners',
    waterResistance: 'Water Resistant',
    warranty: '5 Years Manufacturer Warranty',
    defaultColors: ['#1F2937', '#B03A2E', '#1B4F72'],
    badge: 'Best Seller',
    description:
      'Ultra-lightweight German polycarbonate cabin luggage with 360° dual spinner wheels, flush-mounted TSA combination lock, and multi-stage aluminum telescopic handle.',
  },
  {
    sku: 'NK-TR-75',
    name: 'Voyager 75cm Large Check-in Luggage',
    brand: 'N Kumar Originals',
    category: 'Travel Bags & Trolleys',
    defaultMrp: 9999,
    defaultPrice: 5499,
    material: 'High-Grade ABS + PC Film',
    capacity: '95 Litres (75cm Check-in)',
    laptopSize: 'None',
    lockType: 'TSA Approved Combination Lock',
    wheels: '8-Wheel Dual Spinners',
    waterResistance: 'Water Resistant',
    warranty: '5 Years Manufacturer Warranty',
    defaultColors: ['#1F2937', '#4D5656'],
    badge: 'Heavy Duty',
    description:
      'Spacious heavy-duty check-in luggage with expander feature for 20% extra packing space, scratch-resistant diamond texture, and silent glide wheels.',
  },
  {
    sku: 'NK-BP-URBAN',
    name: 'UrbanTech 15.6" Anti-Theft Laptop Backpack',
    brand: 'N Kumar Originals',
    category: 'Backpacks',
    defaultMrp: 3499,
    defaultPrice: 1799,
    material: 'Water-Resistant 900D Polyester',
    capacity: '28 Litres',
    laptopSize: 'Up to 15.6 inch',
    lockType: 'Anti-Theft Hidden Zipper',
    wheels: 'None (Hand Carry / Backpack)',
    waterResistance: 'Water Resistant',
    warranty: '2 Years Warranty',
    defaultColors: ['#1F2937', '#8D6E63', '#1B4F72'],
    badge: 'Popular',
    description:
      'Ergonomic daily commuter pack with dedicated 15.6" padded laptop sleeve, external USB charging port, luggage strap, and hidden anti-theft security pockets.',
  },
  {
    sku: 'VIP-SKY-55',
    name: 'VIP Skybird 55cm Hard-Shell Cabin Trolley',
    brand: 'VIP',
    category: 'Travel Bags & Trolleys',
    defaultMrp: 6999,
    defaultPrice: 3499,
    material: 'Polycarbonate Hard-Shell',
    capacity: '42 Litres',
    laptopSize: 'None',
    lockType: 'Integrated 3-Digit Number Lock',
    wheels: '4-Wheel 360° Silent Spinners',
    waterResistance: 'Water Resistant',
    warranty: '3 Years International Warranty',
    defaultColors: ['#B03A2E', '#1F2937'],
    badge: '50% OFF',
    description:
      'Official VIP Skybird series cabin trolley with durable frame, smooth rolling spinner wheels, and compression packing straps.',
  },
  {
    sku: 'LAV-TOTE-BRN',
    name: 'Lavie Classic Structured Shoulder Tote',
    brand: 'Lavie',
    category: 'Handbags',
    defaultMrp: 4499,
    defaultPrice: 2299,
    material: 'Vegan PU Leather',
    capacity: '14 Litres',
    laptopSize: 'Up to 13.3 inch',
    lockType: 'None / Standard Zipper',
    wheels: 'None (Hand Carry / Backpack)',
    waterResistance: 'Water Resistant',
    warranty: '1 Year Warranty',
    defaultColors: ['#3E2723', '#8D6E63', '#C9A227'],
    badge: 'Trending',
    description:
      'Elegant multi-compartment women’s tote bag with gold-tone hardware, comfortable dual handles, and detachable sling strap.',
  },
  {
    sku: 'NK-OFF-LEATH',
    name: 'Executive Full-Grain Leather Briefcase',
    brand: 'N Kumar Originals',
    category: 'Office Bags',
    defaultMrp: 8999,
    defaultPrice: 4799,
    material: 'Full-Grain Genuine Leather',
    capacity: '18 Litres',
    laptopSize: 'Up to 16 inch',
    lockType: 'Integrated 3-Digit Number Lock',
    wheels: 'None (Hand Carry / Backpack)',
    waterResistance: 'Water Resistant',
    warranty: 'Lifetime Leather Guarantee',
    defaultColors: ['#3E2723', '#1F2937', '#8D6E63'],
    badge: 'Premium Handcrafted',
    description:
      'Handcrafted genuine hunter leather office briefcase with plush velvet interior lining, brass buckles, and dedicated tablet & laptop compartments.',
  },
  {
    sku: 'BAG-DUFF-GYM',
    name: 'Baggit Active Gym & Travel Duffel Bag',
    brand: 'Baggit',
    category: 'Duffle Bags',
    defaultMrp: 2799,
    defaultPrice: 1299,
    material: 'Ripstop Oxford Nylon',
    capacity: '35 Litres',
    laptopSize: 'None',
    lockType: 'None / Standard Zipper',
    wheels: 'None (Hand Carry / Backpack)',
    waterResistance: 'Water Resistant',
    warranty: '1 Year Warranty',
    defaultColors: ['#1F2937', '#4D5656', '#1B4F72'],
    badge: 'Best Value',
    description:
      'Versatile weekend duffle bag with isolated ventilated shoe compartment, wet towel pocket, and reinforced padded shoulder straps.',
  },
  {
    sku: 'NK-SCH-ERG',
    name: 'ErgoKids Spine-Friendly School Backpack',
    brand: 'N Kumar Originals',
    category: 'School Bags',
    defaultMrp: 2199,
    defaultPrice: 1099,
    material: 'Water-Resistant 900D Polyester',
    capacity: '32 Litres (3 Compartments)',
    laptopSize: 'None',
    lockType: 'None / Standard Zipper',
    wheels: 'None (Hand Carry / Backpack)',
    waterResistance: 'Water Resistant',
    warranty: '1 Year Warranty',
    defaultColors: ['#1B4F72', '#B03A2E', '#4D5656'],
    badge: 'School Special',
    description:
      'Heavy-duty 3-compartment school bag featuring anatomic spine-relief cushioning, double-reinforced base, and night reflective safety strips.',
  },
  {
    sku: 'NK-WAL-RFID',
    name: 'Heritage RFID-Blocking Genuine Leather Bifold Wallet',
    brand: 'N Kumar Originals',
    category: 'Wallets',
    defaultMrp: 1499,
    defaultPrice: 699,
    material: 'Full-Grain Genuine Leather',
    capacity: 'Standard Pocket',
    laptopSize: 'None',
    lockType: 'None / Standard Zipper',
    wheels: 'None (Hand Carry / Backpack)',
    waterResistance: 'Water Resistant',
    warranty: '2 Years Warranty',
    defaultColors: ['#3E2723', '#8D6E63', '#1F2937'],
    badge: 'Must Have',
    description:
      'Slim genuine leather bifold wallet with built-in RFID blocking shield, 8 quick-access card slots, 2 currency notes dividers, and a snap coin pocket.',
  },
]

const STORAGE_KEY = 'nkumar_item_masters_v1'

export function getMasterItems(): MasterItem[] {
  if (typeof window === 'undefined') return INITIAL_ITEM_MASTERS
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (!saved) return INITIAL_ITEM_MASTERS
    const parsed = JSON.parse(saved)
    return Array.isArray(parsed) && parsed.length > 0
      ? parsed
      : INITIAL_ITEM_MASTERS
  } catch (e) {
    console.error('Error loading master items:', e)
    return INITIAL_ITEM_MASTERS
  }
}

export function findMasterBySKU(query: string): MasterItem | undefined {
  if (!query) return undefined
  const items = getMasterItems()
  const clean = query.trim().toUpperCase()
  return items.find((item) => item.sku.toUpperCase() === clean)
}

export function searchMasterItems(query: string): MasterItem[] {
  if (!query) return getMasterItems()
  const items = getMasterItems()
  const clean = query.trim().toLowerCase()
  return items.filter(
    (item) =>
      item.sku.toLowerCase().includes(clean) ||
      item.name.toLowerCase().includes(clean) ||
      item.category.toLowerCase().includes(clean) ||
      item.brand.toLowerCase().includes(clean)
  )
}

export function saveMasterItem(newItem: MasterItem): MasterItem[] {
  if (typeof window === 'undefined') return INITIAL_ITEM_MASTERS
  try {
    const current = getMasterItems()
    const index = current.findIndex(
      (m) => m.sku.toUpperCase() === newItem.sku.trim().toUpperCase()
    )
    let updated: MasterItem[]
    if (index >= 0) {
      updated = [...current]
      updated[index] = newItem
    } else {
      updated = [newItem, ...current]
    }
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
    return updated
  } catch (e) {
    console.error('Error saving master item:', e)
    return INITIAL_ITEM_MASTERS
  }
}
