export type BrandType = 'in-house' | 'traded'

export type BrandMaster = {
  id: string
  name: string
  type: BrandType
  tagline: string
  warrantyYears: number
  origin: string
  isActive: boolean
}

export type CategoryMaster = {
  id: string
  name: string
  hsnCode: string
  gstRate: number
  subCategories: string[]
  description: string
  isActive: boolean
}

export type MaterialMaster = {
  id: string
  name: string
  category: 'Hard-Shell' | 'Fabric' | 'Leather' | 'Hardware'
  durabilityRating: string
  isWaterResistant: boolean
}

export type VendorMaster = {
  id: string
  name: string
  contactPerson: string
  phone: string
  city: string
  gstin: string
  type: 'Brand Distributor' | 'Raw Material Supplier'
  brandsSupplied: string[]
}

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
  productSource?: 'in-house' | 'traded'
}

// ── Initial Seed Data for N. Kumar The Bag Shop (Nadiad) ──

export const INITIAL_BRANDS: BrandMaster[] = [
  {
    id: 'b-nkumar',
    name: 'N Kumar Originals',
    type: 'in-house',
    tagline: 'Handcrafted In-House in Nadiad Workshop',
    warrantyYears: 5,
    origin: 'Nadiad, Gujarat',
    isActive: true,
  },
  {
    id: 'b-vip',
    name: 'VIP',
    type: 'traded',
    tagline: 'Official Authorized Retail Partner',
    warrantyYears: 5,
    origin: 'India',
    isActive: true,
  },
  {
    id: 'b-safari',
    name: 'Safari',
    type: 'traded',
    tagline: 'Authorized Luggage Dealer',
    warrantyYears: 5,
    origin: 'India',
    isActive: true,
  },
  {
    id: 'b-skybags',
    name: 'Skybags',
    type: 'traded',
    tagline: 'Youth & Travel Lifestyle Partner',
    warrantyYears: 3,
    origin: 'India',
    isActive: true,
  },
  {
    id: 'b-americantourister',
    name: 'American Tourister',
    type: 'traded',
    tagline: 'International Travel Partner',
    warrantyYears: 3,
    origin: 'Global / India',
    isActive: true,
  },
  {
    id: 'b-wildcraft',
    name: 'Wildcraft',
    type: 'traded',
    tagline: 'Outdoor & Commuter Gear',
    warrantyYears: 5,
    origin: 'India',
    isActive: true,
  },
  {
    id: 'b-lavie',
    name: 'Lavie',
    type: 'traded',
    tagline: 'Premium Handbag Collection',
    warrantyYears: 1,
    origin: 'India',
    isActive: true,
  },
  {
    id: 'b-baggit',
    name: 'Baggit',
    type: 'traded',
    tagline: 'Eco-Friendly Vegan Handbags',
    warrantyYears: 1,
    origin: 'India',
    isActive: true,
  },
]

export const INITIAL_CATEGORIES: CategoryMaster[] = [
  {
    id: 'cat-travel',
    name: 'Travel Bags & Trolleys',
    hsnCode: '4202',
    gstRate: 18,
    subCategories: ['55cm Cabin Spinner', '65cm Medium Check-in', '75cm Large Check-in', 'Luggage Sets'],
    description: 'Hard-shell & soft-shell suitcases with 360° spinner wheels and TSA lock mechanisms.',
    isActive: true,
  },
  {
    id: 'cat-backpack',
    name: 'Backpacks',
    hsnCode: '4202',
    gstRate: 18,
    subCategories: ['Laptop Backpacks (15.6")', 'Anti-Theft Commute', 'College Backpacks', 'Trekking 50L+'],
    description: 'Ergonomic daily carry, commuter laptop bags, and hiking bags with rain covers.',
    isActive: true,
  },
  {
    id: 'cat-school',
    name: 'School Bags',
    hsnCode: '4202',
    gstRate: 12,
    subCategories: ['Kids Ergonomic (Class 1-5)', 'Senior Student 3-Compartment', 'Character Theme Bags'],
    description: 'Durable, spine-cushioned school bags with reinforced stitching and night reflectors.',
    isActive: true,
  },
  {
    id: 'cat-office',
    name: 'Office Bags',
    hsnCode: '4202',
    gstRate: 18,
    subCategories: ['Leather Briefcases', 'Executive Messenger', 'Doctor Bags', 'Portfolio Folders'],
    description: 'Handcrafted executive bags with padded tablet/laptop sleeves and brass accents.',
    isActive: true,
  },
  {
    id: 'cat-handbags',
    name: 'Handbags',
    hsnCode: '4202',
    gstRate: 18,
    subCategories: ['Shoulder Totes', 'Satchels', 'Sling Bags', 'Clutches'],
    description: 'Designer women handbags in vegan PU leather and textured canvas.',
    isActive: true,
  },
  {
    id: 'cat-duffle',
    name: 'Duffle Bags',
    hsnCode: '4202',
    gstRate: 18,
    subCategories: ['Gym Duffels with Shoe Pocket', 'Trolley Duffels', 'Weekend Leather Holdall'],
    description: 'Versatile travel and gym duffles with water-resistant interior lining.',
    isActive: true,
  },
  {
    id: 'cat-wallets',
    name: 'Wallets',
    hsnCode: '4202',
    gstRate: 18,
    subCategories: ['Bifold RFID Wallets', 'Passport Organizers', 'Card Holders', 'Pure Leather Belts'],
    description: 'Full-grain hunter leather accessories handcrafted in our Nadiad workshop.',
    isActive: true,
  },
]

export const INITIAL_MATERIALS: MaterialMaster[] = [
  {
    id: 'mat-pc',
    name: 'Polycarbonate Hard-Shell (German Bayer Grade)',
    category: 'Hard-Shell',
    durabilityRating: 'Heavy Duty (Unbreakable Flex)',
    isWaterResistant: true,
  },
  {
    id: 'mat-leather',
    name: 'Full-Grain Genuine Hunter Leather',
    category: 'Leather',
    durabilityRating: 'Lifetime Longevity',
    isWaterResistant: false,
  },
  {
    id: 'mat-poly',
    name: 'Water-Resistant 900D Ballistic Polyester',
    category: 'Fabric',
    durabilityRating: 'High Tear-Resistance',
    isWaterResistant: true,
  },
  {
    id: 'mat-pu',
    name: 'Vegan PU Leather (Crush-Resistant)',
    category: 'Fabric',
    durabilityRating: 'Medium Commercial',
    isWaterResistant: true,
  },
  {
    id: 'mat-canvas',
    name: 'Heavy-Duty Waxed Cotton Canvas',
    category: 'Fabric',
    durabilityRating: 'Heavy Rugged',
    isWaterResistant: true,
  },
  {
    id: 'mat-nylon',
    name: 'Ripstop Oxford Nylon',
    category: 'Fabric',
    durabilityRating: 'High Abrasion-Proof',
    isWaterResistant: true,
  },
]

export const INITIAL_VENDORS: VendorMaster[] = [
  {
    id: 'ven-vip-dist',
    name: 'VIP Industries Regional Hub',
    contactPerson: 'Mukeshbhai Shah',
    phone: '+91 98250 11223',
    city: 'Ahmedabad',
    gstin: '24AAACV1234F1Z8',
    type: 'Brand Distributor',
    brandsSupplied: ['VIP', 'Skybags', 'Carlton'],
  },
  {
    id: 'ven-safari-dist',
    name: 'Safari Luggage Western Depot',
    contactPerson: 'Paresh Patel',
    phone: '+91 98980 44556',
    city: 'Surat',
    gstin: '24AABCS5678M1ZK',
    type: 'Brand Distributor',
    brandsSupplied: ['Safari', 'Magnum'],
  },
  {
    id: 'ven-leather-raw',
    name: 'Gujarat Tannery & Leather Works',
    contactPerson: 'Irfan Mansuri',
    phone: '+91 94260 77889',
    city: 'Ahmedabad / Nadiad',
    gstin: '24AALPM9988C1ZR',
    type: 'Raw Material Supplier',
    brandsSupplied: ['N Kumar In-House Raw Leather', 'Hardware & Zippers'],
  },
  {
    id: 'ven-hardware',
    name: 'Apex Zip & Trolley Fitting Corp',
    contactPerson: 'Dineshbhai Prajapati',
    phone: '+91 98790 33221',
    city: 'Nadiad',
    gstin: '24ABCPN3344D1ZU',
    type: 'Raw Material Supplier',
    brandsSupplied: ['TSA Locks', '360 Spinner Wheels', 'YKK Zippers'],
  },
]

export const INITIAL_ITEM_MASTERS: MasterItem[] = [
  {
    sku: 'NK-TR-55',
    name: 'AeroLite 55cm Cabin Spinner Trolley',
    brand: 'N Kumar Originals',
    category: 'Travel Bags & Trolleys',
    defaultMrp: 6999,
    defaultPrice: 3499,
    material: 'Polycarbonate Hard-Shell (German Bayer Grade)',
    capacity: '45 Litres (55cm Cabin)',
    laptopSize: 'None',
    lockType: 'TSA Approved Combination Lock',
    wheels: '4-Wheel 360° Silent Spinners',
    waterResistance: 'Water Resistant',
    warranty: '5 Years Workshop Warranty (Nadiad)',
    defaultColors: ['#1F2937', '#B03A2E', '#1B4F72'],
    badge: 'Best Seller',
    description:
      'Ultra-lightweight German polycarbonate cabin luggage with 360° dual spinner wheels, flush-mounted TSA combination lock, and multi-stage aluminum telescopic handle.',
    productSource: 'in-house',
  },
  {
    sku: 'NK-TR-75',
    name: 'Voyager 75cm Large Check-in Luggage',
    brand: 'N Kumar Originals',
    category: 'Travel Bags & Trolleys',
    defaultMrp: 9999,
    defaultPrice: 5499,
    material: 'Polycarbonate Hard-Shell (German Bayer Grade)',
    capacity: '95 Litres (75cm Check-in)',
    laptopSize: 'None',
    lockType: 'TSA Approved Combination Lock',
    wheels: '8-Wheel Dual Spinners',
    waterResistance: 'Water Resistant',
    warranty: '5 Years Workshop Warranty (Nadiad)',
    defaultColors: ['#1F2937', '#4D5656'],
    badge: 'Heavy Duty',
    description:
      'Spacious heavy-duty check-in luggage with expander feature for 20% extra packing space, scratch-resistant diamond texture, and silent glide wheels.',
    productSource: 'in-house',
  },
  {
    sku: 'NK-BP-URBAN',
    name: 'UrbanTech 15.6" Anti-Theft Laptop Backpack',
    brand: 'N Kumar Originals',
    category: 'Backpacks',
    defaultMrp: 3499,
    defaultPrice: 1799,
    material: 'Water-Resistant 900D Ballistic Polyester',
    capacity: '28 Litres',
    laptopSize: 'Up to 15.6 inch',
    lockType: 'Anti-Theft Hidden Zipper',
    wheels: 'None (Hand Carry / Backpack)',
    waterResistance: 'Water Resistant',
    warranty: '2 Years Workshop Warranty (Nadiad)',
    defaultColors: ['#1F2937', '#8D6E63', '#1B4F72'],
    badge: 'In-House Handcrafted',
    description:
      'Ergonomic daily commuter pack with dedicated 15.6" padded laptop sleeve, external USB charging port, luggage strap, and hidden anti-theft security pockets.',
    productSource: 'in-house',
  },
  {
    sku: 'NK-OFF-LEATH',
    name: 'Executive Full-Grain Leather Briefcase',
    brand: 'N Kumar Originals',
    category: 'Office Bags',
    defaultMrp: 8999,
    defaultPrice: 4799,
    material: 'Full-Grain Genuine Hunter Leather',
    capacity: '18 Litres',
    laptopSize: 'Up to 16 inch',
    lockType: 'Integrated 3-Digit Number Lock',
    wheels: 'None (Hand Carry / Backpack)',
    waterResistance: 'Water Resistant',
    warranty: 'Lifetime Leather Guarantee',
    defaultColors: ['#3E2723', '#1F2937', '#8D6E63'],
    badge: 'Premium Handcrafted in Nadiad',
    description:
      'Handcrafted genuine hunter leather office briefcase with plush velvet interior lining, brass buckles, and dedicated tablet & laptop compartments.',
    productSource: 'in-house',
  },
  {
    sku: 'VIP-SKY-55',
    name: 'VIP Skybird 55cm Hard-Shell Cabin Trolley',
    brand: 'VIP',
    category: 'Travel Bags & Trolleys',
    defaultMrp: 6999,
    defaultPrice: 3499,
    material: 'Polycarbonate Hard-Shell (German Bayer Grade)',
    capacity: '42 Litres',
    laptopSize: 'None',
    lockType: 'Integrated 3-Digit Number Lock',
    wheels: '4-Wheel 360° Silent Spinners',
    waterResistance: 'Water Resistant',
    warranty: '3 Years International Brand Warranty',
    defaultColors: ['#B03A2E', '#1F2937'],
    badge: 'Authorized VIP Dealer',
    description:
      'Official VIP Skybird series cabin trolley with durable frame, smooth rolling spinner wheels, and compression packing straps.',
    productSource: 'traded',
  },
  {
    sku: 'SAF-ANT-65',
    name: 'Safari Anthem 65cm Medium Check-in Trolley',
    brand: 'Safari',
    category: 'Travel Bags & Trolleys',
    defaultMrp: 7999,
    defaultPrice: 3899,
    material: 'Polycarbonate Hard-Shell (German Bayer Grade)',
    capacity: '68 Litres',
    laptopSize: 'None',
    lockType: 'TSA Approved Combination Lock',
    wheels: '8-Wheel Dual Spinners',
    waterResistance: 'Water Resistant',
    warranty: '5 Years International Brand Warranty',
    defaultColors: ['#1B4F72', '#4D5656'],
    badge: 'Official Safari Partner',
    description:
      'Safari Anthem scratch-resistant hard luggage with dual spinner wheels and fixed combination lock.',
    productSource: 'traded',
  },
  {
    sku: 'LAV-TOTE-BRN',
    name: 'Lavie Classic Structured Shoulder Tote',
    brand: 'Lavie',
    category: 'Handbags',
    defaultMrp: 4499,
    defaultPrice: 2299,
    material: 'Vegan PU Leather (Crush-Resistant)',
    capacity: '14 Litres',
    laptopSize: 'Up to 13.3 inch',
    lockType: 'None / Standard Zipper',
    wheels: 'None (Hand Carry / Backpack)',
    waterResistance: 'Water Resistant',
    warranty: '1 Year Brand Warranty',
    defaultColors: ['#3E2723', '#8D6E63', '#C9A227'],
    badge: 'Trending Handbag',
    description:
      'Elegant multi-compartment women’s tote bag with gold-tone hardware, comfortable dual handles, and detachable sling strap.',
    productSource: 'traded',
  },
  {
    sku: 'NK-SCH-ERG',
    name: 'ErgoKids Spine-Friendly School Backpack',
    brand: 'N Kumar Originals',
    category: 'School Bags',
    defaultMrp: 2199,
    defaultPrice: 1099,
    material: 'Water-Resistant 900D Ballistic Polyester',
    capacity: '32 Litres (3 Compartments)',
    laptopSize: 'None',
    lockType: 'None / Standard Zipper',
    wheels: 'None (Hand Carry / Backpack)',
    waterResistance: 'Water Resistant',
    warranty: '1 Year Workshop Warranty',
    defaultColors: ['#1B4F72', '#B03A2E', '#4D5656'],
    badge: 'School Season Special',
    description:
      'Heavy-duty 3-compartment school bag featuring anatomic spine-relief cushioning, double-reinforced base, and night reflective safety strips.',
    productSource: 'in-house',
  },
]

// ── Storage Keys ──
const KEYS = {
  BRANDS: 'nkumar_master_brands_v2',
  CATEGORIES: 'nkumar_master_categories_v2',
  MATERIALS: 'nkumar_master_materials_v2',
  VENDORS: 'nkumar_master_vendors_v2',
  ITEMS: 'nkumar_item_masters_v2',
}

function getStored<T>(key: string, fallback: T[]): T[] {
  if (typeof window === 'undefined') return fallback
  try {
    const saved = window.localStorage.getItem(key)
    if (!saved) return fallback
    const parsed = JSON.parse(saved)
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : fallback
  } catch (e) {
    console.error(`Error loading key ${key}:`, e)
    return fallback
  }
}

function setStored<T>(key: string, value: T[]): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch (e) {
    console.error(`Error saving key ${key}:`, e)
  }
}

// ── Brands API ──
export function getBrands(): BrandMaster[] {
  return getStored(KEYS.BRANDS, INITIAL_BRANDS)
}

export function saveBrand(brand: BrandMaster): BrandMaster[] {
  const current = getBrands()
  const idx = current.findIndex((b) => b.id === brand.id || b.name.toLowerCase() === brand.name.toLowerCase())
  const updated = idx >= 0
    ? current.map((b, i) => (i === idx ? brand : b))
    : [brand, ...current]
  setStored(KEYS.BRANDS, updated)
  return updated
}

export function deleteBrand(id: string): BrandMaster[] {
  const current = getBrands().filter((b) => b.id !== id)
  setStored(KEYS.BRANDS, current)
  return current
}

// ── Categories API ──
export function getCategories(): CategoryMaster[] {
  return getStored(KEYS.CATEGORIES, INITIAL_CATEGORIES)
}

export function saveCategory(cat: CategoryMaster): CategoryMaster[] {
  const current = getCategories()
  const idx = current.findIndex((c) => c.id === cat.id || c.name.toLowerCase() === cat.name.toLowerCase())
  const updated = idx >= 0
    ? current.map((c, i) => (i === idx ? cat : c))
    : [cat, ...current]
  setStored(KEYS.CATEGORIES, updated)
  return updated
}

export function deleteCategory(id: string): CategoryMaster[] {
  const current = getCategories().filter((c) => c.id !== id)
  setStored(KEYS.CATEGORIES, current)
  return current
}

// ── Materials API ──
export function getMaterials(): MaterialMaster[] {
  return getStored(KEYS.MATERIALS, INITIAL_MATERIALS)
}

export function saveMaterial(mat: MaterialMaster): MaterialMaster[] {
  const current = getMaterials()
  const idx = current.findIndex((m) => m.id === mat.id || m.name.toLowerCase() === mat.name.toLowerCase())
  const updated = idx >= 0
    ? current.map((m, i) => (i === idx ? mat : m))
    : [mat, ...current]
  setStored(KEYS.MATERIALS, updated)
  return updated
}

export function deleteMaterial(id: string): MaterialMaster[] {
  const current = getMaterials().filter((m) => m.id !== id)
  setStored(KEYS.MATERIALS, current)
  return current
}

// ── Vendors API ──
export function getVendors(): VendorMaster[] {
  return getStored(KEYS.VENDORS, INITIAL_VENDORS)
}

export function saveVendor(ven: VendorMaster): VendorMaster[] {
  const current = getVendors()
  const idx = current.findIndex((v) => v.id === ven.id || v.name.toLowerCase() === ven.name.toLowerCase())
  const updated = idx >= 0
    ? current.map((v, i) => (i === idx ? ven : v))
    : [ven, ...current]
  setStored(KEYS.VENDORS, updated)
  return updated
}

export function deleteVendor(id: string): VendorMaster[] {
  const current = getVendors().filter((v) => v.id !== id)
  setStored(KEYS.VENDORS, current)
  return current
}

// ── Item SKU Masters API ──
export function getMasterItems(): MasterItem[] {
  return getStored(KEYS.ITEMS, INITIAL_ITEM_MASTERS)
}

export function findMasterBySKU(query: string): MasterItem | undefined {
  if (!query) return undefined
  const items = getMasterItems()
  const clean = query.trim().toUpperCase()
  return items.find((item) => item.sku.toUpperCase() === clean)
}

export function saveMasterItem(newItem: MasterItem): MasterItem[] {
  const current = getMasterItems()
  const index = current.findIndex(
    (m) => m.sku.toUpperCase() === newItem.sku.trim().toUpperCase()
  )
  const updated = index >= 0
    ? current.map((m, i) => (i === index ? newItem : m))
    : [newItem, ...current]
  setStored(KEYS.ITEMS, updated)
  return updated
}

export function deleteMasterItem(sku: string): MasterItem[] {
  const current = getMasterItems().filter((m) => m.sku.toUpperCase() !== sku.toUpperCase())
  setStored(KEYS.ITEMS, current)
  return current
}

export function resetAllMastersToDefaults(): void {
  if (typeof window === 'undefined') return
  window.localStorage.removeItem(KEYS.BRANDS)
  window.localStorage.removeItem(KEYS.CATEGORIES)
  window.localStorage.removeItem(KEYS.MATERIALS)
  window.localStorage.removeItem(KEYS.VENDORS)
  window.localStorage.removeItem(KEYS.ITEMS)
}
