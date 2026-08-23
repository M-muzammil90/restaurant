// ─── Utility Functions ────────────────────────────────────────────────────────

/** Format price in PKR with comma separators */
export const formatPrice = (amount) =>
  `Rs. ${Number(amount).toLocaleString('en-PK')}`

/** Calculate discount percentage */
export const calcDiscount = (original, discounted) =>
  Math.round(((original - discounted) / original) * 100)

/** Clamp a number between min and max */
export const clamp = (value, min, max) => Math.min(Math.max(value, min), max)

/** Truncate text to n characters */
export const truncate = (text = '', n = 80) =>
  text.length > n ? text.slice(0, n).trimEnd() + '…' : text

/** Format date as "Month YYYY" */
export const formatDate = (dateStr) =>
  new Date(dateStr).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })

/** Generate a random order ID */
export const generateOrderId = () =>
  'LD-' + Math.random().toString(36).toUpperCase().slice(2, 9)

/** Validate email */
export const isValidEmail = (email) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

/** Validate Pakistani phone */
export const isValidPhone = (phone) =>
  /^(\+92|0)3[0-9]{9}$/.test(phone.replace(/\s/g, ''))

/** Password strength: returns 0–4 */
export const passwordStrength = (pwd) => {
  let score = 0
  if (pwd.length >= 8)        score++
  if (/[A-Z]/.test(pwd))      score++
  if (/[0-9]/.test(pwd))      score++
  if (/[^A-Za-z0-9]/.test(pwd)) score++
  return score
}

export const strengthLabel = (score) =>
  ['', 'Weak', 'Fair', 'Good', 'Strong'][score] ?? ''

export const strengthColor = (score) =>
  ['', 'bg-red-500', 'bg-yellow-400', 'bg-blue-400', 'bg-green-500'][score] ?? ''

/** Scroll to element by ID */
export const scrollTo = (id) =>
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

/** Debounce */
export const debounce = (fn, delay) => {
  let timer
  return (...args) => {
    clearTimeout(timer)
    timer = setTimeout(() => fn(...args), delay)
  }
}
