// ─── Constants ────────────────────────────────────────────────────────────────

export const BRAND = {
  name: 'Lahori Darbar',
  tagline: 'The Taste of Authenticity',
  description:
    'Pakistan\'s premier dining destination for authentic BBQ, rich curries, and family feasts. Crafted with heritage recipes and the finest ingredients.',
  phone: '+92 300 123 4567',
  email: 'hello@lahoridarbar.com',
  founded: '2008',
  branches: 12,
  dishes: 60,
  customers: '150K+',
  years: '15+',
  social: {
    facebook:  'https://facebook.com',
    instagram: 'https://instagram.com',
    twitter:   'https://twitter.com',
    youtube:   'https://youtube.com',
    tiktok:    'https://tiktok.com',
  },
}

export const NAV_LINKS = [
  { label: 'Home',        path: '/' },
  { label: 'Menu',        path: '/menu' },
  { label: 'Deals',       path: '/deals' },
  { label: 'About',       path: '/about' },
  { label: 'Locations',   path: '/locations' },
  { label: 'Gallery',     path: '/gallery' },
  { label: 'Reservation', path: '/reservation' },
  { label: 'Contact',     path: '/contact' },
]

export const CATEGORIES = [
  { id: 'all',         label: 'All',          icon: '🍽️' },
  { id: 'bbq',         label: 'BBQ',          icon: '🔥' },
  { id: 'pakistani',   label: 'Pakistani',    icon: '🍛' },
  { id: 'chinese',     label: 'Chinese',      icon: '🥢' },
  { id: 'continental', label: 'Continental',  icon: '🥩' },
  { id: 'seafood',     label: 'Seafood',      icon: '🦐' },
  { id: 'burgers',     label: 'Burgers',      icon: '🍔' },
  { id: 'pizza',       label: 'Pizza',        icon: '🍕' },
  { id: 'desserts',    label: 'Desserts',     icon: '🍮' },
  { id: 'drinks',      label: 'Drinks',       icon: '🥤' },
]

export const ORDER_STATUSES = [
  { key: 'pending',      label: 'Pending',          color: 'text-yellow-600  bg-yellow-50  border-yellow-200' },
  { key: 'confirmed',    label: 'Confirmed',         color: 'text-blue-600    bg-blue-50    border-blue-200' },
  { key: 'preparing',   label: 'Preparing',         color: 'text-orange-600  bg-orange-50  border-orange-200' },
  { key: 'ready',        label: 'Ready',             color: 'text-purple-600  bg-purple-50  border-purple-200' },
  { key: 'out_delivery', label: 'Out for Delivery',  color: 'text-indigo-600  bg-indigo-50  border-indigo-200' },
  { key: 'delivered',    label: 'Delivered',         color: 'text-green-700   bg-green-50   border-green-200' },
  { key: 'cancelled',    label: 'Cancelled',         color: 'text-red-600     bg-red-50     border-red-200' },
]

export const TRACKING_STEPS = [
  { key: 'placed',    label: 'Order Placed',     icon: '📋' },
  { key: 'confirmed', label: 'Confirmed',         icon: '✅' },
  { key: 'preparing', label: 'Preparing',         icon: '👨‍🍳' },
  { key: 'ready',     label: 'Ready',             icon: '🍽️' },
  { key: 'delivery',  label: 'Out for Delivery',  icon: '🚴' },
  { key: 'delivered', label: 'Delivered',         icon: '🎉' },
]

export const DELIVERY_FEE   = 99
export const TAX_RATE        = 0.05 
export const FREE_DELIVERY_THRESHOLD = 999
