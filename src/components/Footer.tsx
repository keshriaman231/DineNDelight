import { Link } from 'react-router-dom'
import { Phone, MapPin, Clock, Star, Instagram, Facebook } from 'lucide-react'
import { RESTAURANT } from '../lib/supabase'

export default function Footer() {
  return (
    <footer className="bg-brown-dark border-t border-gold/20 pt-16 pb-8">
      <div className="container-luxury px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src="/images/Logo.png" alt="Dine & Delight" className="h-12 w-12 object-contain" />
              <div className="font-display text-xl font-bold gold-text">DINE & DELIGHT</div>
            </div>
            <p className="text-cream/60 text-sm font-body leading-relaxed">
              {RESTAURANT.tagline}. Authentic taste, premium ambience, and memorable moments in the heart of Bokaro Steel City.
            </p>
            <div className="flex items-center gap-2 mt-4">
              <Star className="fill-gold text-gold" size={16} />
              <span className="text-gold text-sm font-body">{RESTAURANT.rating} Rating · {RESTAURANT.reviews}+ Reviews</span>
            </div>
          </div>

          <div>
            <h4 className="font-display text-lg text-gold mb-4">Quick Links</h4>
            <div className="flex flex-col gap-2">
              {[
                { name: 'Home', path: '/' },
                { name: 'About Us', path: '/about' },
                { name: 'Menu', path: '/menu' },
                { name: 'Banquet & Events', path: '/banquet' },
                { name: 'Contact', path: '/contact' },
              ].map((link) => (
                <Link key={link.path} to={link.path} className="text-cream/60 text-sm hover:text-gold transition-colors">
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-lg text-gold mb-4">Contact</h4>
            <div className="flex flex-col gap-3 text-sm text-cream/60">
              <div className="flex items-start gap-2">
                <MapPin size={16} className="text-gold mt-0.5 shrink-0" />
                <span>{RESTAURANT.address}</span>
              </div>
              <a href={`tel:${RESTAURANT.phoneRaw}`} className="flex items-center gap-2 hover:text-gold transition-colors">
                <Phone size={16} className="text-gold" />
                {RESTAURANT.phone}
              </a>
              <div className="flex items-center gap-2">
                <Clock size={16} className="text-gold" />
                {RESTAURANT.hours}
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-display text-lg text-gold mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full glass-card flex items-center justify-center hover:border-gold transition-colors">
                <Instagram size={18} className="text-gold" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full glass-card flex items-center justify-center hover:border-gold transition-colors">
                <Facebook size={18} className="text-gold" />
              </a>
              <a href={RESTAURANT.whatsapp} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full glass-card flex items-center justify-center hover:border-gold transition-colors">
                <Phone size={18} className="text-gold" />
              </a>
            </div>
            <p className="text-cream/40 text-xs mt-4 font-body">
              Indian · Chinese · Continental · Tandoor<br />
              Pizza · Pasta · Burger · Rolls · Momos
            </p>
          </div>
        </div>

        <div className="border-t border-gold/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-cream/40 text-xs font-body">
            © {new Date().getFullYear()} Dine & Delight. All rights reserved.
          </p>
          <p className="text-cream/40 text-xs font-body">
            Crafted with passion for fine dining.
          </p>
        </div>
      </div>
    </footer>
  )
}
