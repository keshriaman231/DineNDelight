import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { Award, Leaf, Sparkles, ChefHat, Zap, Crown, X } from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'
import Counter from '../components/Counter'

const whyChooseUs = [
  { icon: Crown, title: 'Premium Dining', desc: 'A luxury dining experience with elegant ambience and impeccable service.' },
  { icon: Leaf, title: 'Fresh Ingredients', desc: 'We use only the finest, freshest ingredients sourced daily for authentic taste.' },
  { icon: Sparkles, title: 'Luxury Ambience', desc: 'Immerse yourself in a warm, sophisticated atmosphere designed for memorable moments.' },
  { icon: ChefHat, title: 'Experienced Chef', desc: 'Our master chefs bring years of expertise to every dish, crafting culinary perfection.' },
  { icon: Zap, title: 'Fast Service', desc: 'Quick, attentive service without compromising on quality or the dining experience.' },
  { icon: Award, title: 'Affordable Luxury', desc: 'Premium dining at accessible prices — luxury that fits your budget.' },
]

const galleryImages = [
  { src: '/images/gallery/collage.webp', category: 'Interior', caption: 'Restaurant Interior' },
  { src: '/images/gallery/collage2.webp', category: 'Food', caption: 'Signature Dishes' },
  { src: '/images/gallery/collage.webp', category: 'Events', caption: 'Special Events' },
  { src: '/images/gallery/collage2.webp', category: 'Banquet', caption: 'Banquet Hall' },
  { src: '/images/gallery/collage.webp', category: 'Food', caption: 'Chef Specials' },
  { src: '/images/gallery/collage2.webp', category: 'Interior', caption: 'Dining Area' },
  { src: '/images/gallery/collage.webp', category: 'Banquet', caption: 'Event Setup' },
  { src: '/images/gallery/collage2.webp', category: 'Events', caption: 'Celebrations' },
]

const galleryCategories = ['All', 'Interior', 'Food', 'Events', 'Banquet']

export default function About() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [lightbox, setLightbox] = useState<string | null>(null)

  const filteredImages = activeCategory === 'All'
    ? galleryImages
    : galleryImages.filter((img) => img.category === activeCategory)

  return (
    <div className="bg-primary min-h-screen pt-20">
      {/* Hero */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="/images/Hero2.png" alt="" className="w-full h-full object-cover opacity-25" />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/60 via-primary/70 to-primary" />
        </div>
        <div className="relative z-10 text-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-gold text-sm tracking-[0.3em] font-body">OUR STORY</span>
            <h1 className="font-display text-4xl md:text-6xl font-bold mt-3">About <span className="gold-text">Dine & Delight</span></h1>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="section-padding">
        <div className="container-luxury">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <div>
                <span className="text-gold text-sm tracking-[0.3em] font-body">WELCOME TO</span>
                <h2 className="font-display text-3xl md:text-4xl font-bold mt-2 mb-6">A Journey of <span className="gold-text">Culinary Excellence</span></h2>
                <div className="space-y-4 text-cream/70 font-body leading-relaxed">
                  <p>
                    Dine & Delight was born from a passion for bringing exceptional dining experiences to Bokaro Steel City. What started as a dream to serve authentic, high-quality cuisine has grown into one of the most beloved fine dining destinations in Jharkhand.
                  </p>
                  <p>
                    Our philosophy is simple: combine the finest ingredients, masterful cooking techniques, and a warm, luxurious atmosphere to create moments that linger long after the last bite. Every dish tells a story, every visit creates a memory.
                  </p>
                  <p>
                    From intimate dinners to grand celebrations in our banquet hall, we are committed to making every occasion special. Our team of experienced chefs and dedicated staff work tirelessly to ensure that each guest leaves with a smile.
                  </p>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <div className="relative">
                <div className="glass-card p-2 rounded-2xl overflow-hidden">
                  <img src="/images/Hero2.png" alt="Dine & Delight" className="w-full h-[400px] object-cover rounded-xl" />
                </div>
                <div className="absolute -bottom-6 -right-6 glass-card p-6 rounded-2xl hidden md:block">
                  <div className="text-gold font-display text-3xl font-bold">4.4★</div>
                  <div className="text-cream/60 text-sm font-body">Google Rating</div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-brown-dark/50">
        <div className="container-luxury">
          <ScrollReveal>
            <div className="text-center mb-12">
              <span className="text-gold text-sm tracking-[0.3em] font-body">WHY CHOOSE US</span>
              <h2 className="font-display text-3xl md:text-5xl font-bold mt-2">The Dine & Delight <span className="gold-text">Difference</span></h2>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChooseUs.map((item, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className="glass-card p-8 hover:border-gold/50 transition-all duration-300 hover:-translate-y-2 group">
                  <div className="w-14 h-14 rounded-full bg-gold/10 flex items-center justify-center mb-4 group-hover:bg-gold/20 transition-colors">
                    <item.icon className="text-gold" size={28} />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-cream mb-2">{item.title}</h3>
                  <p className="text-cream/60 text-sm font-body leading-relaxed">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Counter */}
      <section className="section-padding">
        <div className="container-luxury">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {[
              { end: 5000, suffix: '+', label: 'Happy Customers' },
              { end: 100, suffix: '+', label: 'Menu Items' },
              { end: 4, suffix: '.4★', label: 'Google Rating' },
            ].map((stat, i) => (
              <ScrollReveal key={i} delay={i * 0.15}>
                <div className="glass-card p-8">
                  <div className="font-display text-4xl md:text-5xl font-bold gold-text mb-2">
                    {stat.suffix === '.4★' ? (
                      <span>4.4★</span>
                    ) : (
                      <Counter end={stat.end} suffix={stat.suffix} />
                    )}
                  </div>
                  <div className="text-cream/60 font-body">{stat.label}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Masonry Gallery */}
      <section className="section-padding bg-brown-dark/50">
        <div className="container-luxury">
          <ScrollReveal>
            <div className="text-center mb-8">
              <span className="text-gold text-sm tracking-[0.3em] font-body">GALLERY</span>
              <h2 className="font-display text-3xl md:text-5xl font-bold mt-2">Moments at <span className="gold-text">Dine & Delight</span></h2>
            </div>
          </ScrollReveal>

          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {galleryCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-body transition-all ${
                  activeCategory === cat
                    ? 'bg-gold text-primary font-semibold'
                    : 'glass text-cream/70 hover:text-gold hover:border-gold/50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            {filteredImages.map((img, i) => (
              <ScrollReveal key={i} delay={i * 0.05}>
                <div
                  className="relative group overflow-hidden rounded-xl cursor-pointer break-inside-avoid"
                  onClick={() => setLightbox(img.src)}
                >
                  <img src={img.src} alt={img.caption} className="w-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                    <div>
                      <div className="text-gold text-xs font-body">{img.category}</div>
                      <div className="text-cream font-display text-lg">{img.caption}</div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] bg-primary/95 flex items-center justify-center p-6"
            onClick={() => setLightbox(null)}
          >
            <button className="absolute top-6 right-6 text-gold hover:text-gold-light" onClick={() => setLightbox(null)}>
              <X size={32} />
            </button>
            <motion.img
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              src={lightbox}
              alt="Gallery"
              className="max-w-full max-h-[85vh] rounded-xl object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
