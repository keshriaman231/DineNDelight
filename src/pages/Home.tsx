import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { Star, Utensils, Users, Truck, Car, Calendar, ChevronRight, Quote } from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'
import CoverflowSlideshow from '../components/CoverflowSlideshow'
import { RESTAURANT, supabase } from '../lib/supabase'
import type { Testimonial } from '../types'

const categories = [
  { name: 'Indian', icon: '🍛', desc: 'Rich traditional flavors' },
  { name: 'Chinese', icon: '🥡', desc: 'Wok-tossed perfection' },
  { name: 'Continental', icon: '🍝', desc: 'Global cuisine favorites' },
  { name: 'Pizza', icon: '🍕', desc: 'Wood-fired delights' },
  { name: 'Burger', icon: '🍔', desc: 'Juicy gourmet burgers' },
  { name: 'Tandoor', icon: '🔥', desc: 'Smoky tandoor specials' },
  { name: 'Rolls', icon: '🌯', desc: 'Flavorful wraps & rolls' },
  { name: 'Momos', icon: '🥟', desc: 'Steamed & fried dumplings' },
]

const heroSlides = [
  { src: '/images/Hero1.png', title: 'Welcome to Dine & Delight', subtitle: 'A Fine Dining Experience in Bokaro Steel City' },
  { src: '/images/Hero2.png', title: 'Exquisite Ambience', subtitle: 'Premium interiors designed for memorable moments' },
  { src: '/images/menu1.png', title: 'Authentic Cuisine', subtitle: 'Indian, Chinese, Continental & Tandoor specialties' },
  { src: '/images/Banquetevents.png', title: 'Banquet & Events', subtitle: 'Celebrate your special occasions with us' },
]

const chefRecommendations = [
  { name: 'Butter Chicken', price: '₹320', desc: 'Rich tomato butter gravy with tender chicken', img: '/images/menu/butterchicken.png' },
  { name: 'Paneer Tikka', price: '₹220', desc: 'Char-grilled marinated cottage cheese', img: '/images/menu/paneertikka.png' },
  { name: 'Margherita Pizza', price: '₹220', desc: 'Classic mozzarella with fresh basil', img: '/images/menu/margheritapizza.png' },
  { name: 'Tandoori Chicken', price: '₹480', desc: 'Full chicken marinated in yogurt & spices', img: '/images/menu/tandoorichicken.png' },
]

export default function Home() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([])

  useEffect(() => {
    supabase.from('testimonials').select('*').eq('is_active', true).then(({ data }) => {
      if (data && data.length > 0) setTestimonials(data)
      else setTestimonials([
        { id: '1', name: 'Rajesh Kumar', rating: 5, review: 'Absolutely loved the dining experience! The ambience is perfect for family dinners.', is_active: true },
        { id: '2', name: 'Priya Sharma', rating: 4, review: 'Great food and lovely atmosphere. The banquet hall was beautifully decorated.', is_active: true },
        { id: '3', name: 'Amit Singh', rating: 5, review: 'Dine & Delight is our go-to place for celebrations. The tandoori platter is amazing!', is_active: true },
      ])
    })
  }, [])

  const [activeTestimonial, setActiveTestimonial] = useState(0)

  useEffect(() => {
    if (testimonials.length === 0) return
    const timer = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [testimonials.length])

  return (
    <div className="bg-primary">
      {/* Hero Section with 3D Coverflow Slideshow */}
      {/* <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
        <div className="absolute inset-0 bg-gradient-to-b from-primary via-primary/95 to-primary" />

        <div className="container-luxury relative z-10 px-6 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 2.0 }}
            className="text-center mb-8"
          >
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="h-[1px] w-12 bg-gold" />
              <span className="text-gold text-sm tracking-[0.3em] font-body">FINE DINING</span>
              <div className="h-[1px] w-12 bg-gold" />
            </div>
            <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-4">
              Experience <span className="gold-text">Luxury Dining</span> Like Never Before
            </h1>
            <p className="text-cream/70 text-lg font-body mb-8 max-w-2xl mx-auto">
              Authentic Taste. Premium Ambience. Memorable Moments. Your destination for exquisite cuisine in Bokaro Steel City.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/book-table" className="btn-gold">Book Table</Link>
              <Link to="/menu" className="btn-outline-gold">Explore Menu</Link>
            </div>
          </motion.div> */}
      <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
        <div className="absolute inset-0 bg-gradient-to-b from-primary via-primary/95 to-primary" />

        <div className="container-luxury relative z-10 px-6 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 1.2 }}
            className="text-center mb-8 max-w-4xl mx-auto relative p-8 md:p-12 rounded-2xl overflow-hidden"
          >
            {/* BACKGROUND IMAGE LAYER: Positioned absolutely behind the content with custom low opacity */}
            <div
              className="absolute inset-0 bg-cover bg-center opacity-75 pointer-events-none mix-blend-overlay"
              style={{ backgroundImage: `url('/Hero1.png')` }}
            />

            {/* CONTENT LAYER: Keeps your text fully sharp and 100% opaque */}
            <div className="relative z-10">
              <div className="flex items-center justify-center gap-2 mb-4">
                <div className="h-[1px] w-12 bg-gold" />
                <span className="text-gold text-sm tracking-[0.3em] font-body">FINE DINING</span>
                <div className="h-[1px] w-12 bg-gold" />
              </div>
              <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-4">
                Experience <span className="gold-text">Luxury Dining</span> Like Never Before
              </h1>
              <p className="text-cream/70 text-lg font-body mb-8 max-w-2xl mx-auto">
                Authentic Taste. Premium Ambience. Memorable Moments. Your destination for exquisite cuisine in Bokaro Steel City.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 2.5 }}
          >
            <CoverflowSlideshow slides={heroSlides} />
          </motion.div>
        </div>
      </section>

      {/* Highlights Strip */}
      <section className="bg-brown-dark border-y border-gold/10 py-6">
        <div className="container-luxury px-6">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {[
              { icon: Star, label: `${RESTAURANT.rating} Rating`, sub: `${RESTAURANT.reviews}+ Reviews` },
              { icon: Utensils, label: '100+', sub: 'Menu Items' },
              { icon: Users, label: 'Banquet', sub: 'Available' },
              { icon: Truck, label: 'Home', sub: 'Delivery' },
              { icon: Car, label: 'Drive', sub: 'Through' },
              { icon: Calendar, label: '11 AM–11 PM', sub: 'Open Daily' },
            ].map((item, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className="flex flex-col items-center text-center gap-1">
                  <item.icon className="text-gold mb-1" size={24} />
                  <div className="text-gold font-body font-semibold text-sm">{item.label}</div>
                  <div className="text-cream/50 text-xs font-body">{item.sub}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Category Cards */}
      <section className="section-padding">
        <div className="container-luxury">
          <ScrollReveal>
            <div className="text-center mb-12">
              <span className="text-gold text-sm tracking-[0.3em] font-body">OUR CUISINES</span>
              <h2 className="font-display text-3xl md:text-5xl font-bold mt-2">Explore Our <span className="gold-text">Menu</span></h2>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.map((cat, i) => (
              <ScrollReveal key={cat.name} delay={i * 0.08}>
                <Link to="/menu" className="group glass-card p-6 flex flex-col items-center text-center hover:border-gold/50 transition-all duration-300 hover:-translate-y-2">
                  <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">{cat.icon}</div>
                  <h3 className="font-display text-lg font-semibold text-cream group-hover:text-gold transition-colors">{cat.name}</h3>
                  <p className="text-cream/50 text-xs mt-1 font-body">{cat.desc}</p>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Chef Recommendations */}
      <section className="section-padding bg-brown-dark/50">
        <div className="container-luxury">
          <ScrollReveal>
            <div className="text-center mb-12">
              <span className="text-gold text-sm tracking-[0.3em] font-body">SPECIAL SELECTION</span>
              <h2 className="font-display text-3xl md:text-5xl font-bold mt-2">Chef's <span className="gold-text">Recommendations</span></h2>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {chefRecommendations.map((item, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className="glass-card overflow-hidden group hover:border-gold/50 transition-all duration-300 hover:-translate-y-2">
                  <div className="h-48 overflow-hidden">
                    <img src={item.img} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-display text-lg font-semibold text-cream">{item.name}</h3>
                      <span className="text-gold font-body font-semibold">{item.price}</span>
                    </div>
                    <p className="text-cream/50 text-sm font-body">{item.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding">
        <div className="container-luxury">
          <ScrollReveal>
            <div className="text-center mb-12">
              <span className="text-gold text-sm tracking-[0.3em] font-body">TESTIMONIALS</span>
              <h2 className="font-display text-3xl md:text-5xl font-bold mt-2">What Our <span className="gold-text">Guests Say</span></h2>
            </div>
          </ScrollReveal>
          <div className="max-w-3xl mx-auto">
            <div className="glass-card p-8 md:p-12 relative">
              <Quote className="absolute top-6 left-6 text-gold/20" size={48} />
              <div className="relative z-10">
                {testimonials[activeTestimonial] && (
                  <motion.div
                    key={activeTestimonial}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    <div className="flex gap-1 mb-4 justify-center">
                      {Array.from({ length: testimonials[activeTestimonial].rating }).map((_, i) => (
                        <Star key={i} className="fill-gold text-gold" size={20} />
                      ))}
                    </div>
                    <p className="text-cream/80 text-lg font-body text-center leading-relaxed mb-6">
                      "{testimonials[activeTestimonial].review}"
                    </p>
                    <div className="text-center">
                      <div className="text-gold font-display text-lg font-semibold">{testimonials[activeTestimonial].name}</div>
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
            <div className="flex justify-center gap-2 mt-6">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveTestimonial(i)}
                  className={`h-2 rounded-full transition-all ${i === activeTestimonial ? 'w-8 bg-gold' : 'w-2 bg-gold/30'}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="section-padding bg-brown-dark/50">
        <div className="container-luxury">
          <ScrollReveal>
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className="text-gold text-sm tracking-[0.3em] font-body">GALLERY</span>
                <h2 className="font-display text-3xl md:text-5xl font-bold mt-2">A Glimpse of <span className="gold-text">Dine & Delight</span></h2>
              </div>
              <Link to="/about" className="hidden md:flex items-center gap-1 text-gold hover:text-gold-light transition-colors text-sm font-body">
                View All <ChevronRight size={16} />
              </Link>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { img: 'https://images.pexels.com/photos/67468/pexels-photo-67468.jpeg?auto=compress&cs=tinysrgb&w=600', label: 'Interior' },
              { img: 'https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg?auto=compress&cs=tinysrgb&w=600', label: 'Food' },
              { img: 'https://images.pexels.com/photos/3171837/pexels-photo-3171837.jpeg?auto=compress&cs=tinysrgb&w=600', label: 'Events' },
              { img: 'https://images.pexels.com/photos/1581384/pexels-photo-1581384.jpeg?auto=compress&cs=tinysrgb&w=600', label: 'Banquet' },
            ].map((item, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <Link to="/about" className="group relative block h-48 md:h-64 overflow-hidden rounded-xl">
                  <img src={item.img} alt={item.label} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <span className="text-cream font-display text-lg">{item.label}</span>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0">
          <img src="/images/gallery/collage2.webp" alt="" className="w-full h-full object-cover opacity-15" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/80 to-primary" />
        </div>
        <div className="container-luxury relative z-10 px-6 text-center">
          <ScrollReveal>
            <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
              Reserve Your <span className="gold-text">Table Today</span>
            </h2>
            <p className="text-cream/70 text-lg font-body mb-8 max-w-2xl mx-auto">
              Book your table now and experience the finest dining in Bokaro Steel City. Whether it's a romantic dinner, family gathering, or special celebration — we make every moment memorable.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/book-table" className="btn-gold">Book a Table</Link>
              <a href={RESTAURANT.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-outline-gold">WhatsApp Us</a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}
