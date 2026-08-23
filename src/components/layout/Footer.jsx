// ─── Footer ───────────────────────────────────────────────────────────────────
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin, Clock } from 'lucide-react'
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
} from 'react-icons/fa'
import { BRAND } from '../../constants'
import Container from '../common/Container'


const quickLinks = [
  { label: 'Home',        to: '/' },
  { label: 'Menu',        to: '/menu' },
  { label: 'Deals',       to: '/deals' },
  { label: 'About Us',    to: '/about' },
  { label: 'Gallery',     to: '/gallery' },
  { label: 'Contact',     to: '/contact' },
]

const customerLinks = [
  { label: 'My Account',   to: '/profile' },
  { label: 'My Orders',    to: '/profile/orders' },
  { label: 'Reservations', to: '/profile/reservations' },
  { label: 'Wishlist',     to: '/profile/wishlist' },
]

const socialLinks = [
  {
    icon: FaFacebookF,
    href: BRAND.social.facebook,
    label: 'Facebook',
  },
  {
    icon: FaInstagram,
    href: BRAND.social.instagram,
    label: 'Instagram',
  },
  {
    icon: FaTwitter,
    href: BRAND.social.twitter,
    label: 'Twitter / X',
  },
  {
    icon: FaYoutube,
    href: BRAND.social.youtube,
    label: 'YouTube',
  },
]

export default function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (email.trim()) {
      setSubscribed(true)
      setEmail('')
    }
  }

  return (
    <footer className="bg-secondary text-white/80" aria-label="Site footer">
      {/* ── Main footer ── */}
      <Container className="py-16 lg:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">

          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-5" aria-label="Lahori Darbar home">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white font-display font-bold">
                LD
              </div>
              <div>
                <p className="text-white font-display font-bold text-xl leading-none">Lahori Darbar</p>
                <p className="text-white/40 text-[10px] tracking-widest uppercase mt-0.5">
                  Authentic Pakistani Cuisine
                </p>
              </div>
            </Link>
            <p className="text-sm leading-relaxed max-w-xs mb-6">
              {BRAND.description}
            </p>
            <div className="flex items-center gap-3">
             {socialLinks.map(({ icon: Icon, href, label }) => (
  <a
    key={label}
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={label}
    className="w-9 h-9 rounded-lg border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:border-primary hover:bg-primary/10 transition-smooth"
  >
    <Icon size={16} />
  </a>
))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4 uppercase tracking-widest">Quick Links</h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm hover:text-primary transition-smooth flex items-center gap-1.5 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-primary/40 group-hover:bg-primary transition-smooth" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4 uppercase tracking-widest">Customer</h3>
            <ul className="space-y-2.5">
              {customerLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm hover:text-primary transition-smooth flex items-center gap-1.5 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-primary/40 group-hover:bg-primary transition-smooth" />
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/reservation" className="text-sm hover:text-primary transition-smooth flex items-center gap-1.5 group">
                  <span className="w-1 h-1 rounded-full bg-primary/40 group-hover:bg-primary transition-smooth" />
                  Reservations
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4 uppercase tracking-widest">Contact</h3>
            <ul className="space-y-3">
              <li>
                <a href={`tel:${BRAND.phone}`} className="flex items-start gap-3 text-sm hover:text-primary transition-smooth group">
                  <Phone size={15} className="mt-0.5 shrink-0 text-primary/60 group-hover:text-primary transition-smooth" />
                  {BRAND.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${BRAND.email}`} className="flex items-start gap-3 text-sm hover:text-primary transition-smooth group">
                  <Mail size={15} className="mt-0.5 shrink-0 text-primary/60 group-hover:text-primary transition-smooth" />
                  {BRAND.email}
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm">
                <MapPin size={15} className="mt-0.5 shrink-0 text-primary/60" />
                23-B MM Alam Road, Gulberg III, Lahore
              </li>
              <li className="flex items-start gap-3 text-sm">
                <Clock size={15} className="mt-0.5 shrink-0 text-primary/60" />
                <span>Mon – Sun: 12 PM – 1 AM<br />Fri – Sat: 11 AM – 2 AM</span>
              </li>
            </ul>

            {/* Newsletter */}
            <div className="mt-6">
              <h4 className="text-white text-xs font-semibold uppercase tracking-widest mb-3">Newsletter</h4>
              {subscribed ? (
                <p className="text-primary text-sm font-medium">✓ Thank you for subscribing!</p>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email"
                    required
                    aria-label="Subscribe to newsletter"
                    className="flex-1 min-w-0 px-3 py-2 rounded-lg bg-white/10 border border-white/10 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-primary focus:bg-white/15 transition-smooth"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-primary rounded-lg text-white text-sm font-medium hover:bg-primary-dark transition-smooth shrink-0"
                  >
                    Subscribe
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </Container>

      {/* ── Bottom bar ── */}
      <div className="border-t border-white/8">
        <Container className="py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/40">
            <p>© {new Date().getFullYear()} Lahori Darbar. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <Link to="/privacy" className="hover:text-white transition-smooth">Privacy Policy</Link>
              <Link to="/terms"   className="hover:text-white transition-smooth">Terms &amp; Conditions</Link>
            </div>
          </div>
        </Container>
      </div>
    </footer>
  )
}
