'use client'

export interface Branch {
  id: 'B1' | 'B2'
  code: string
  name: string
  tagline: string
  address: string
  city: string
  pincode: string
  phone: string
  email: string
  gstin: string
  managerName: string
  isPrimary?: boolean
}

export const BRANCHES: Branch[] = [
  {
    id: 'B1',
    code: 'NX1',
    name: 'N. Kumar Showroom (Nexus-1)',
    tagline: 'Flagship Showroom & Retail Counter',
    address: '101 Nexus-1 Complex, Opp. McDonald\'s, College Road',
    city: 'Nadiad',
    pincode: '387001',
    phone: '+91 98250 99887',
    email: 'nexus1@nkumarbags.com',
    gstin: '24AAAFN1234F1Z5',
    managerName: 'Rajeshbhai Patel',
    isPrimary: true,
  },
  {
    id: 'B2',
    code: 'STN',
    name: 'N. Kumar Workshop & Station Outlet',
    tagline: 'Wholesale Depot & Workshop Outlet',
    address: 'Shop No. 4, Ground Floor, Station Road, Near Railway Station',
    city: 'Nadiad',
    pincode: '387002',
    phone: '+91 98250 99888',
    email: 'station@nkumarbags.com',
    gstin: '24AAAFN1234F1Z5',
    managerName: 'Kiritbhai Chauhan',
    isPrimary: false,
  },
]

export interface PosProductItem {
  id: string
  sku: string
  barcode: string
  name: string
  category: string
  subCategory?: string
  mrp: number
  price: number // Selling price / Retail price
  costPrice: number
  gstRate: number // e.g. 18 (18%)
  hsnCode: string
  image: string
  color: string
  capacity?: string
  material?: string
  onlineStock: number
  b1Stock: number // Nexus-1 Showroom Stock
  b2Stock: number // Station Road Outlet Stock
  rackLocationB1?: string
  rackLocationB2?: string
  minThreshold: number
  isPublishedOnline?: boolean // True if also available on e-commerce website
}

export interface PosCartItem {
  product: PosProductItem
  quantity: number
  unitPrice: number
  discountPercent: number
  discountAmount: number
  taxAmount: number
  lineTotal: number
}

export interface PosCustomer {
  name: string
  phone: string
  email?: string
  address?: string
  gstin?: string
}

export interface PosOrder {
  id: string
  invoiceNumber: string
  branchId: 'B1' | 'B2'
  branchName: string
  customer: PosCustomer
  items: PosCartItem[]
  subtotal: number
  totalDiscount: number
  taxableAmount: number
  cgst: number
  sgst: number
  totalAmount: number
  roundOff: number
  grandTotal: number
  paymentMode: 'Cash' | 'UPI' | 'Card' | 'Split'
  cashTendered?: number
  changeDue?: number
  upiReference?: string
  cardLast4?: string
  notes?: string
  cashierName: string
  createdAt: string
  status: 'Completed' | 'Refunded' | 'Cancelled'
}

export interface StockTransferRecord {
  id: string
  transferNo: string
  fromBranch: 'B1' | 'B2' | 'ONLINE'
  toBranch: 'B1' | 'B2' | 'ONLINE'
  sku: string
  productName: string
  quantity: number
  reason: string
  transferredBy: string
  date: string
}

const STORAGE_PRODUCTS_KEY = 'nkumar_pos_products_v1'
const STORAGE_ORDERS_KEY = 'nkumar_pos_orders_v1'
const STORAGE_TRANSFERS_KEY = 'nkumar_pos_transfers_v1'
const STORAGE_ACTIVE_BRANCH_KEY = 'nkumar_pos_active_branch'

export const INITIAL_POS_PRODUCTS: PosProductItem[] = [
  {
    id: 'prod-001',
    sku: 'NK-SB-01',
    barcode: '890100100101',
    name: 'Executive Ergonomic Laptop Backpack 32L',
    category: 'Laptop Backpacks',
    subCategory: 'Professional / Office',
    mrp: 2499,
    price: 1899,
    costPrice: 950,
    gstRate: 18,
    hsnCode: '4202',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=400&q=80',
    color: 'Obsidian Black',
    capacity: '32 Liters',
    material: '1680D Ballistic Nylon',
    onlineStock: 24,
    b1Stock: 18,
    b2Stock: 30,
    rackLocationB1: 'Rack A-01',
    rackLocationB2: 'Workshop Shelf-2',
    minThreshold: 5,
  },
  {
    id: 'prod-002',
    sku: 'NK-SB-02',
    barcode: '890100100102',
    name: 'Scholar Elite Orthopedic School Bag 28L',
    category: 'School Bags',
    subCategory: 'Kids & Students',
    mrp: 1499,
    price: 1099,
    costPrice: 520,
    gstRate: 18,
    hsnCode: '4202',
    image: 'https://images.unsplash.com/photo-1577733966973-d680bffd2e80?auto=format&fit=crop&w=400&q=80',
    color: 'Navy Blue & Orange',
    capacity: '28 Liters',
    material: 'Waterproof 900D Polyester',
    onlineStock: 45,
    b1Stock: 32,
    b2Stock: 50,
    rackLocationB1: 'Rack B-03',
    rackLocationB2: 'Floor Stack-1',
    minThreshold: 10,
  },
  {
    id: 'prod-003',
    sku: 'NK-TR-01',
    barcode: '890100100103',
    name: 'Voyager Expandable Duffle Trolley Bag 55cm',
    category: 'Travel & Duffle',
    subCategory: 'Travel Luggage',
    mrp: 3299,
    price: 2499,
    costPrice: 1300,
    gstRate: 18,
    hsnCode: '4202',
    image: 'https://images.unsplash.com/photo-1581553680321-4fffae59fccd?auto=format&fit=crop&w=400&q=80',
    color: 'Charcoal Grey',
    capacity: '55 Liters',
    material: 'High-Tensile Polycarbonate & Fabric',
    onlineStock: 12,
    b1Stock: 8,
    b2Stock: 15,
    rackLocationB1: 'Display Stand 1',
    rackLocationB2: 'Workshop Bay-3',
    minThreshold: 4,
  },
  {
    id: 'prod-004',
    sku: 'NK-OF-01',
    barcode: '890100100104',
    name: 'Presidential Leatherette Messenger Briefcase',
    category: 'Office & Briefcase',
    subCategory: 'Corporate',
    mrp: 2799,
    price: 2199,
    costPrice: 1100,
    gstRate: 18,
    hsnCode: '4202',
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=400&q=80',
    color: 'Vintage Brown',
    capacity: '18 Liters',
    material: 'Premium Vegan Leather',
    onlineStock: 15,
    b1Stock: 11,
    b2Stock: 6,
    rackLocationB1: 'Glass Shelf C-02',
    rackLocationB2: 'Shelf 4',
    minThreshold: 3,
  },
  {
    id: 'prod-005',
    sku: 'NK-CL-01',
    barcode: '890100100105',
    name: 'Campus Trendsetter Unisex College Backpack',
    category: 'College & Casual',
    subCategory: 'Youth & Daily',
    mrp: 1299,
    price: 899,
    costPrice: 420,
    gstRate: 18,
    hsnCode: '4202',
    image: 'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=400&q=80',
    color: 'Olive Green',
    capacity: '24 Liters',
    material: 'Durable Canvas & Matte PU',
    onlineStock: 35,
    b1Stock: 25,
    b2Stock: 40,
    rackLocationB1: 'Rack A-04',
    rackLocationB2: 'Workshop Shelf-1',
    minThreshold: 8,
  },
  {
    id: 'prod-006',
    sku: 'NK-GY-01',
    barcode: '890100100106',
    name: 'Apex Athletic Gym & Sports Duffle Bag',
    category: 'Travel & Duffle',
    subCategory: 'Sports & Fitness',
    mrp: 1199,
    price: 799,
    costPrice: 380,
    gstRate: 18,
    hsnCode: '4202',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=400&q=80',
    color: 'Crimson Red / Black',
    capacity: '26 Liters',
    material: 'Ripstop Water-Resistant Poly',
    onlineStock: 20,
    b1Stock: 14,
    b2Stock: 22,
    rackLocationB1: 'Display Hook 3',
    rackLocationB2: 'Box Storage D',
    minThreshold: 5,
  },
]

// ── GETTERS & STATE FUNCTIONS ──

const STORAGE_BRANCHES_KEY = 'nkumar_pos_branches_v1'

export function getBranches(): Branch[] {
  if (typeof window === 'undefined') return BRANCHES
  try {
    const raw = localStorage.getItem(STORAGE_BRANCHES_KEY)
    if (!raw) {
      localStorage.setItem(STORAGE_BRANCHES_KEY, JSON.stringify(BRANCHES))
      return BRANCHES
    }
    return JSON.parse(raw)
  } catch (e) {
    return BRANCHES
  }
}

export function saveBranch(branchData: Omit<Branch, 'id'> & { id?: string }): Branch {
  const list = getBranches()
  const branchId = branchData.id || `B${list.length + 1}`

  const existingIndex = list.findIndex((b) => b.id === branchId)
  const updatedBranch: Branch = {
    ...branchData,
    id: branchId,
  }

  let updatedList: Branch[]
  if (existingIndex !== -1) {
    updatedList = [...list]
    updatedList[existingIndex] = updatedBranch
  } else {
    updatedList = [...list, updatedBranch]
  }

  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_BRANCHES_KEY, JSON.stringify(updatedList))
    window.dispatchEvent(new Event('nkumar_branches_updated'))
  }
  return updatedBranch
}

export function deleteBranch(branchId: string): boolean {
  const list = getBranches()
  if (list.length <= 1) return false // Prevent deleting last branch

  const filtered = list.filter((b) => b.id !== branchId)
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_BRANCHES_KEY, JSON.stringify(filtered))
    window.dispatchEvent(new Event('nkumar_branches_updated'))
  }
  return true
}

export function getActiveBranch(): string {
  if (typeof window === 'undefined') return 'B1'
  const saved = localStorage.getItem(STORAGE_ACTIVE_BRANCH_KEY)
  if (saved) return saved
  return 'B1'
}

export function setActiveBranch(branch: string) {
  if (typeof window === 'undefined') return
  localStorage.setItem(STORAGE_ACTIVE_BRANCH_KEY, branch)
  window.dispatchEvent(new Event('nkumar_branch_changed'))
}

export function getBranchDetails(branchId: string): Branch {
  const list = getBranches()
  return list.find((b) => b.id === branchId) || list[0] || BRANCHES[0]
}

export function getPosProducts(): PosProductItem[] {
  if (typeof window === 'undefined') return INITIAL_POS_PRODUCTS
  try {
    const raw = localStorage.getItem(STORAGE_PRODUCTS_KEY)
    if (!raw) {
      localStorage.setItem(STORAGE_PRODUCTS_KEY, JSON.stringify(INITIAL_POS_PRODUCTS))
      return INITIAL_POS_PRODUCTS
    }
    return JSON.parse(raw)
  } catch (e) {
    return INITIAL_POS_PRODUCTS
  }
}

export function savePosProducts(products: PosProductItem[]) {
  if (typeof window === 'undefined') return
  localStorage.setItem(STORAGE_PRODUCTS_KEY, JSON.stringify(products))
  window.dispatchEvent(new Event('nkumar_pos_products_updated'))
}

export function findProductByBarcodeOrSku(query: string): PosProductItem | null {
  const clean = query.trim().toUpperCase()
  if (!clean) return null
  const products = getPosProducts()
  return (
    products.find(
      (p) =>
        p.barcode.toUpperCase() === clean ||
        p.sku.toUpperCase() === clean ||
        p.name.toUpperCase().includes(clean)
    ) || null
  )
}

export function addOfflineProduct(item: Omit<PosProductItem, 'id' | 'barcode'> & { barcode?: string }): PosProductItem {
  const products = getPosProducts()
  const id = `prod-${Date.now()}`
  const barcode = item.barcode?.trim() || `890100100${String(products.length + 1).padStart(3, '0')}`

  const newProduct: PosProductItem = {
    ...item,
    id,
    barcode,
    isPublishedOnline: item.isPublishedOnline ?? false, // Default to FALSE (strictly offline)
  }

  const updated = [newProduct, ...products]
  savePosProducts(updated)
  return newProduct
}

export function togglePublishOnline(productId: string): boolean {
  const products = getPosProducts()
  const pIndex = products.findIndex((p) => p.id === productId)
  if (pIndex === -1) return false

  products[pIndex].isPublishedOnline = !products[pIndex].isPublishedOnline
  savePosProducts(products)
  return products[pIndex].isPublishedOnline || false
}

export function getStockForBranch(product: PosProductItem, branchId: 'B1' | 'B2' | 'ALL'): number {
  if (branchId === 'B1') return product.b1Stock
  if (branchId === 'B2') return product.b2Stock
  return product.b1Stock + product.b2Stock + product.onlineStock
}

export function getPosOrders(): PosOrder[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = localStorage.getItem(STORAGE_ORDERS_KEY)
    if (!raw) return []
    return JSON.parse(raw)
  } catch (e) {
    return []
  }
}

export function createPosOrder(orderData: Omit<PosOrder, 'id' | 'invoiceNumber' | 'createdAt'>): PosOrder {
  const orders = getPosOrders()
  const branchPrefix = orderData.branchId
  const branchOrderCount = orders.filter((o) => o.branchId === branchPrefix).length + 1
  const invoiceNumber = `INV-${branchPrefix}-${String(1000 + branchOrderCount).padStart(5, '0')}`

  const newOrder: PosOrder = {
    ...orderData,
    id: `pos-${Date.now()}`,
    invoiceNumber,
    createdAt: new Date().toISOString(),
  }

  // Deduct branch inventory
  const products = getPosProducts()
  orderData.items.forEach((item) => {
    const pIndex = products.findIndex((p) => p.id === item.product.id)
    if (pIndex !== -1) {
      if (orderData.branchId === 'B1') {
        products[pIndex].b1Stock = Math.max(0, products[pIndex].b1Stock - item.quantity)
      } else {
        products[pIndex].b2Stock = Math.max(0, products[pIndex].b2Stock - item.quantity)
      }
    }
  })

  savePosProducts(products)

  const updatedOrders = [newOrder, ...orders]
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_ORDERS_KEY, JSON.stringify(updatedOrders))
    window.dispatchEvent(new Event('nkumar_pos_orders_updated'))
  }

  return newOrder
}

export function getStockTransfers(): StockTransferRecord[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = localStorage.getItem(STORAGE_TRANSFERS_KEY)
    if (!raw) return []
    return JSON.parse(raw)
  } catch (e) {
    return []
  }
}

export function executeStockTransfer(
  from: 'B1' | 'B2' | 'ONLINE',
  to: 'B1' | 'B2' | 'ONLINE',
  productId: string,
  quantity: number,
  reason: string,
  transferredBy: string = 'Store Admin'
): boolean {
  if (from === to || quantity <= 0) return false

  const products = getPosProducts()
  const pIndex = products.findIndex((p) => p.id === productId)
  if (pIndex === -1) return false

  const p = products[pIndex]

  // Check available source stock
  let available = 0
  if (from === 'B1') available = p.b1Stock
  else if (from === 'B2') available = p.b2Stock
  else if (from === 'ONLINE') available = p.onlineStock

  if (available < quantity) return false

  // Deduct from source
  if (from === 'B1') p.b1Stock -= quantity
  else if (from === 'B2') p.b2Stock -= quantity
  else if (from === 'ONLINE') p.onlineStock -= quantity

  // Add to destination
  if (to === 'B1') p.b1Stock += quantity
  else if (to === 'B2') p.b2Stock += quantity
  else if (to === 'ONLINE') p.onlineStock += quantity

  savePosProducts(products)

  // Record transfer log
  const transfers = getStockTransfers()
  const newTransfer: StockTransferRecord = {
    id: `tr-${Date.now()}`,
    transferNo: `TR-${String(100 + transfers.length + 1)}`,
    fromBranch: from,
    toBranch: to,
    sku: p.sku,
    productName: p.name,
    quantity,
    reason: reason || 'Inventory balancing between branches',
    transferredBy,
    date: new Date().toISOString(),
  }

  const updatedTransfers = [newTransfer, ...transfers]
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_TRANSFERS_KEY, JSON.stringify(updatedTransfers))
    window.dispatchEvent(new Event('nkumar_pos_transfers_updated'))
  }

  return true
}
