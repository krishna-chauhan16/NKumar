export type UserRole = 'admin' | 'buyer' | 'customer' | 'seller'

export type AuthUser = {
  id: string | number
  firstname: string
  lastname: string
  name?: string
  username: string
  email: string
  mobile?: string
  role: UserRole
  token?: string
  avatar?: string
  rewardPoints?: number
  membershipTier?: 'Silver' | 'Gold' | 'Platinum'
  city?: string
  assignedBranchId?: string // 'B1' (Nexus-1), 'B2' (Station Rd), or undefined for Super Admin
  isBranchStaff?: boolean
}

export type BuyerOrder = {
  id: string
  orderNumber: string
  date: string
  status: 'Confirmed' | 'Workshop Processing' | 'Shipped' | 'Out for Delivery' | 'Delivered' | 'Cancelled'
  items: {
    name: string
    sku: string
    brand: string
    quantity: number
    price: number
    image: string
    color: string
    isManufacturedInHouse?: boolean
  }[]
  totalAmount: number
  deliveryAddress: string
  trackingNumber?: string
  estimatedDelivery?: string
  paymentMethod: string
  invoiceNumber: string
}

export type BuyerAddress = {
  id: string
  title: 'Home' | 'Office' | 'Store Pickup'
  fullName: string
  phone: string
  street: string
  city: string
  state: string
  pincode: string
  isDefault: boolean
}

export type CustomBagInquiry = {
  id: string
  inquiryNumber: string
  bagType: string
  quantity: number
  material: string
  customLogo: boolean
  purpose: 'School Bulk Order' | 'Corporate Gift' | 'Custom Leather' | 'Personalized Luggage'
  notes: string
  status: 'Received' | 'Quotation Sent' | 'In Sample Making' | 'Approved'
  submittedAt: string
}

// ── Default Test Users ──
export const DEMO_ADMIN: AuthUser = {
  id: 'usr-admin-1',
  firstname: 'Super',
  lastname: 'Admin',
  name: 'N. Kumar Master Admin',
  username: 'admin@nkumar.com',
  email: 'admin@nkumar.com',
  mobile: '+91 99982 33335',
  role: 'admin',
  city: 'Nadiad',
  assignedBranchId: undefined, // undefined = Master Admin (Access to ALL branches & revenues)
}

export const DEMO_STAFF_B1: AuthUser = {
  id: 'usr-staff-b1',
  firstname: 'Rajeshbhai',
  lastname: 'Patel',
  name: 'Rajeshbhai Patel (Nexus-1)',
  username: 'nexus1@nkumarbags.com',
  email: 'nexus1@nkumarbags.com',
  mobile: '+91 98250 99887',
  role: 'admin',
  city: 'Nadiad',
  assignedBranchId: 'B1', // Strictly restricted to Branch 1 (Nexus-1 Showroom)
  isBranchStaff: true,
}

export const DEMO_STAFF_B2: AuthUser = {
  id: 'usr-staff-b2',
  firstname: 'Kiritbhai',
  lastname: 'Chauhan',
  name: 'Kiritbhai Chauhan (Station Rd)',
  username: 'station@nkumarbags.com',
  email: 'station@nkumarbags.com',
  mobile: '+91 98250 99888',
  role: 'admin',
  city: 'Nadiad',
  assignedBranchId: 'B2', // Strictly restricted to Branch 2 (Station Rd Outlet)
  isBranchStaff: true,
}

export function isMasterAdmin(user: AuthUser | null): boolean {
  if (!user) return true // Default view for development
  return user.role === 'admin' && !user.assignedBranchId
}

export function getUserBranch(user: AuthUser | null): string | null {
  if (!user) return null
  return user.assignedBranchId || null
}

export const DEMO_BUYER: AuthUser = {
  id: 'usr-buyer-1',
  firstname: 'Jignesh',
  lastname: 'Patel',
  name: 'Jignesh Patel',
  username: 'jignesh.patel@gmail.com',
  email: 'jignesh.patel@gmail.com',
  mobile: '+91 98250 99887',
  role: 'buyer',
  rewardPoints: 340,
  membershipTier: 'Gold',
  city: 'Nadiad',
}

// ── Default Buyer Orders ──
export const INITIAL_ORDERS: BuyerOrder[] = [
  {
    id: 'ord-101',
    orderNumber: 'NK-ORD-2026-8841',
    date: '18 Aug 2026',
    status: 'Shipped',
    totalAmount: 4799,
    deliveryAddress: 'B-402, Shivam Residency, College Road, Nadiad, Gujarat – 387001',
    trackingNumber: 'DELHIVERY-NK-992837',
    estimatedDelivery: '22 Aug 2026',
    paymentMethod: 'UPI / Online Payment',
    invoiceNumber: 'INV-2026-NKR-0884',
    items: [
      {
        name: 'AeroLite 55cm Cabin Spinner Trolley',
        sku: 'NK-TR-55',
        brand: 'N Kumar Originals',
        quantity: 1,
        price: 3499,
        image: '/products/trolley-red.png',
        color: '#B03A2E',
        isManufacturedInHouse: true,
      },
      {
        name: 'Junior Ergo School Bag',
        sku: 'BAG-SCH-01',
        brand: 'Baggit',
        quantity: 1,
        price: 1299,
        image: '/products/school-teal.png',
        color: '#1B6B6B',
        isManufacturedInHouse: false,
      },
    ],
  },
  {
    id: 'ord-102',
    orderNumber: 'NK-ORD-2026-7729',
    date: '02 Aug 2026',
    status: 'Delivered',
    totalAmount: 1799,
    deliveryAddress: '101, Nadiad Nexus-1 Showroom (Store Pickup)',
    trackingNumber: 'STORE-PICKUP-CONFIRMED',
    estimatedDelivery: '03 Aug 2026',
    paymentMethod: 'Store Pickup Cash / UPI',
    invoiceNumber: 'INV-2026-NKR-0772',
    items: [
      {
        name: 'UrbanTech 15.6" Anti-Theft Laptop Backpack',
        sku: 'NK-BP-URBAN',
        brand: 'N Kumar Originals',
        quantity: 1,
        price: 1799,
        image: '/products/backpack-tan.png',
        color: '#8D6E63',
        isManufacturedInHouse: true,
      },
    ],
  },
]

export const INITIAL_ADDRESSES: BuyerAddress[] = [
  {
    id: 'addr-1',
    title: 'Home',
    fullName: 'Jignesh Patel',
    phone: '+91 98250 99887',
    street: 'B-402, Shivam Residency, Behind Reliance Mall, College Road',
    city: 'Nadiad',
    state: 'Gujarat',
    pincode: '387001',
    isDefault: true,
  },
  {
    id: 'addr-2',
    title: 'Office',
    fullName: 'Jignesh Patel (Office)',
    phone: '+91 98250 99887',
    street: 'Plot No. 12, GIDC Phase-2, Near Station Road',
    city: 'Nadiad',
    state: 'Gujarat',
    pincode: '387002',
    isDefault: false,
  },
  {
    id: 'addr-3',
    title: 'Store Pickup',
    fullName: 'Store Pickup Counter',
    phone: '+91 99982 33335',
    street: '101, Nadiad Nexus-1, Opposite McDonald’s, College Road',
    city: 'Nadiad',
    state: 'Gujarat',
    pincode: '387001',
    isDefault: false,
  },
]

export const INITIAL_INQUIRIES: CustomBagInquiry[] = [
  {
    id: 'inq-1',
    inquiryNumber: 'NKR-INQ-2026-042',
    bagType: 'Heavy Duty 3-Compartment School Backpacks',
    quantity: 150,
    material: 'Water-Resistant 900D Ballistic Polyester',
    customLogo: true,
    purpose: 'School Bulk Order',
    notes: 'School logo embroidered on front pocket with reflective safety strip for Class 5 to 10 students.',
    status: 'Quotation Sent',
    submittedAt: '15 Aug 2026',
  },
]

// ── Storage Keys ──
const USER_KEY = 'nkumar_active_user_v1'
const ORDERS_KEY = 'nkumar_buyer_orders_v1'
const ADDRESSES_KEY = 'nkumar_buyer_addresses_v1'
const INQUIRIES_KEY = 'nkumar_custom_inquiries_v1'

// ── Auth User Functions ──
export function getActiveUser(): AuthUser | null {
  if (typeof window === 'undefined') return null
  try {
    const stored = window.localStorage.getItem(USER_KEY) || window.sessionStorage.getItem(USER_KEY)
    if (!stored) return null
    return JSON.parse(stored)
  } catch (e) {
    console.error('Error getting active user:', e)
    return null
  }
}

export function setActiveUser(user: AuthUser, remember = true): void {
  if (typeof window === 'undefined') return
  try {
    const json = JSON.stringify(user)
    if (remember) {
      window.localStorage.setItem(USER_KEY, json)
    }
    window.sessionStorage.setItem(USER_KEY, json)
    if (user.token) {
      window.localStorage.setItem('token', user.token)
      window.sessionStorage.setItem('token', user.token)
    }
    window.dispatchEvent(new Event('auth_state_changed'))
  } catch (e) {
    console.error('Error setting active user:', e)
  }
}

export function logoutActiveUser(): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.removeItem(USER_KEY)
    window.sessionStorage.removeItem(USER_KEY)
    window.localStorage.removeItem('token')
    window.sessionStorage.removeItem('token')
    window.dispatchEvent(new Event('auth_state_changed'))
  } catch (e) {
    console.error('Error logging out:', e)
  }
}

// ── Buyer Orders Functions ──
export function getBuyerOrders(): BuyerOrder[] {
  if (typeof window === 'undefined') return INITIAL_ORDERS
  try {
    const saved = window.localStorage.getItem(ORDERS_KEY)
    if (!saved) return INITIAL_ORDERS
    const parsed = JSON.parse(saved)
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_ORDERS
  } catch (e) {
    return INITIAL_ORDERS
  }
}

export function addBuyerOrder(newOrder: BuyerOrder): BuyerOrder[] {
  const current = getBuyerOrders()
  const updated = [newOrder, ...current]
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(ORDERS_KEY, JSON.stringify(updated))
  }
  return updated
}

// ── Buyer Addresses Functions ──
export function getBuyerAddresses(): BuyerAddress[] {
  if (typeof window === 'undefined') return INITIAL_ADDRESSES
  try {
    const saved = window.localStorage.getItem(ADDRESSES_KEY)
    if (!saved) return INITIAL_ADDRESSES
    const parsed = JSON.parse(saved)
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_ADDRESSES
  } catch (e) {
    return INITIAL_ADDRESSES
  }
}

export function saveBuyerAddress(addr: BuyerAddress): BuyerAddress[] {
  const current = getBuyerAddresses()
  const idx = current.findIndex((a) => a.id === addr.id)
  const updated = idx >= 0
    ? current.map((a, i) => (i === idx ? addr : a))
    : [addr, ...current]
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(ADDRESSES_KEY, JSON.stringify(updated))
  }
  return updated
}

export function deleteBuyerAddress(id: string): BuyerAddress[] {
  const current = getBuyerAddresses().filter((a) => a.id !== id)
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(ADDRESSES_KEY, JSON.stringify(current))
  }
  return current
}

// ── Custom Inquiries Functions ──
export function getCustomInquiries(): CustomBagInquiry[] {
  if (typeof window === 'undefined') return INITIAL_INQUIRIES
  try {
    const saved = window.localStorage.getItem(INQUIRIES_KEY)
    if (!saved) return INITIAL_INQUIRIES
    const parsed = JSON.parse(saved)
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_INQUIRIES
  } catch (e) {
    return INITIAL_INQUIRIES
  }
}

export function addCustomInquiry(inq: CustomBagInquiry): CustomBagInquiry[] {
  const current = getCustomInquiries()
  const updated = [inq, ...current]
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(INQUIRIES_KEY, JSON.stringify(updated))
  }
  return updated
}
