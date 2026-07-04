import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, Users, Calendar, PartyPopper } from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'
import { supabase, RESTAURANT } from '../lib/supabase'

const eventTypes = ['Weddings', 'Birthdays', 'Corporate', 'Anniversaries', 'Receptions', 'Kitty Parties', 'Conferences']

const packages = [
  {
    name: 'Silver',
    price: '₹350',
    perPerson: '/ person',
    features: ['Elegant decoration', 'Buffet dinner', 'Welcome drinks', 'Standard lighting', 'Service staff', 'Basic sound system'],
    popular: false,
  },
  {
    name: 'Gold',
    price: '₹550',
    perPerson: '/ person',
    features: ['Premium decoration', 'Multi-cuisine buffet', 'Welcome drinks & mocktails', 'Ambient lighting', 'Dedicated service team', 'DJ & sound system', 'Photography setup'],
    popular: true,
  },
  {
    name: 'Premium',
    price: '₹800',
    perPerson: '/ person',
    features: ['Luxury themed decoration', 'Premium multi-cuisine buffet', 'Welcome drinks & cocktails', 'Professional lighting design', 'Personal event manager', 'Live music / DJ', 'Professional photography', 'Valet parking'],
    popular: false,
  },
]

export default function Banquet() {
  const [form, setForm] = useState({
    name: '', phone: '', eventType: 'Weddings', guests: '', date: '', budget: '', requirements: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.phone) return

    await supabase.from('banquet_bookings').insert({
      name: form.name,
      phone: form.phone,
      event_type: form.eventType,
      guests: parseInt(form.guests) || 0,
      event_date: form.date,
      budget: form.budget,
      requirements: form.requirements,
      status: 'pending',
    })

    let msg = `*Banquet Booking Request*\n\n`
    msg += `*Name:* ${form.name}\n`
    msg += `*Phone:* ${form.phone}\n`
    msg += `*Event Type:* ${form.eventType}\n`
    msg += `*Guests:* ${form.guests}\n`
    msg += `*Date:* ${form.date}\n`
    if (form.budget) msg += `*Budget:* ${form.budget}\n`
    if (form.requirements) msg += `*Requirements:* ${form.requirements}\n`

    window.open(`${RESTAURANT.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank')
    setSubmitted(true)
    setForm({ name: '', phone: '', eventType: 'Weddings', guests: '', date: '', budget: '', requirements: '' })
    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <div className="bg-primary min-h-screen pt-20">
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="/images/gallery/collage.webp" alt="" className="w-full h-full object-cover opacity-25" />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/60 via-primary/70 to-primary" />
        </div>
        <div className="relative z-10 text-center px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <PartyPopper className="text-gold mx-auto mb-4" size={48} />
            <span className="text-gold text-sm tracking-[0.3em] font-body">CELEBRATE WITH US</span>
            <h1 className="font-display text-4xl md:text-6xl font-bold mt-3">Banquet & <span className="gold-text">Events</span></h1>
            <p className="text-cream/70 mt-4 font-body max-w-2xl mx-auto">
              From weddings to corporate gatherings, we create unforgettable experiences tailored to your special occasion.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Event Types */}
      <section className="section-padding">
        <div className="container-luxury">
          <ScrollReveal>
            <div className="text-center mb-12">
              <span className="text-gold text-sm tracking-[0.3em] font-body">WE HOST</span>
              <h2 className="font-display text-3xl md:text-5xl font-bold mt-2">Every <span className="gold-text">Celebration</span></h2>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {eventTypes.map((event, i) => (
              <ScrollReveal key={event} delay={i * 0.05}>
                <div className="glass-card p-4 text-center hover:border-gold/50 transition-all hover:-translate-y-1">
                  <div className="text-gold font-display text-sm md:text-base font-semibold">{event}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="section-padding bg-brown-dark/50">
        <div className="container-luxury">
          <ScrollReveal>
            <div className="text-center mb-12">
              <span className="text-gold text-sm tracking-[0.3em] font-body">PACKAGES</span>
              <h2 className="font-display text-3xl md:text-5xl font-bold mt-2">Choose Your <span className="gold-text">Package</span></h2>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {packages.map((pkg, i) => (
              <ScrollReveal key={pkg.name} delay={i * 0.15}>
                <div className={`glass-card p-8 relative ${pkg.popular ? 'border-gold/60' : ''}`}>
                  {pkg.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gold text-primary text-xs font-semibold px-4 py-1 rounded-full">
                      Most Popular
                    </div>
                  )}
                  <h3 className="font-display text-2xl font-bold text-cream mb-2">{pkg.name}</h3>
                  <div className="mb-6">
                    <span className="font-display text-4xl font-bold gold-text">{pkg.price}</span>
                    <span className="text-cream/50 text-sm font-body ml-2">{pkg.perPerson}</span>
                  </div>
                  <div className="space-y-3 mb-8">
                    {pkg.features.map((feature) => (
                      <div key={feature} className="flex items-center gap-2">
                        <Check className="text-gold shrink-0" size={16} />
                        <span className="text-cream/70 text-sm font-body">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <a href="#booking" className={`w-full block text-center ${pkg.popular ? 'btn-gold' : 'btn-outline-gold'}`}>
                    Book Now
                  </a>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="section-padding">
        <div className="container-luxury">
          <ScrollReveal>
            <div className="text-center mb-8">
              <span className="text-gold text-sm tracking-[0.3em] font-body">GALLERY</span>
              <h2 className="font-display text-3xl md:text-5xl font-bold mt-2">Banquet <span className="gold-text">Showcase</span></h2>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              '/images/gallery/collage.webp',
              '/images/gallery/collage2.webp',
              '/images/gallery/collage.webp',
              '/images/gallery/collage2.webp',
              '/images/gallery/collage.webp',
              '/images/gallery/collage2.webp',
            ].map((img, i) => (
              <ScrollReveal key={i} delay={i * 0.08}>
                <div className="h-48 md:h-64 overflow-hidden rounded-xl group">
                  <img src={img} alt={`Banquet ${i + 1}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Form */}
      <section id="booking" className="section-padding bg-brown-dark/50">
        <div className="container-luxury max-w-2xl">
          <ScrollReveal>
            <div className="text-center mb-8">
              <span className="text-gold text-sm tracking-[0.3em] font-body">BOOK NOW</span>
              <h2 className="font-display text-3xl md:text-5xl font-bold mt-2">Reserve Your <span className="gold-text">Event</span></h2>
              <p className="text-cream/60 mt-4 font-body">Fill out the form and we'll get back to you with a confirmation.</p>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <form onSubmit={handleSubmit} className="glass-card p-8 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-cream/60 text-sm font-body block mb-1">Name *</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-4 py-2.5 bg-brown-dark/50 border border-gold/20 rounded-lg text-cream focus:outline-none focus:border-gold/50"
                  />
                </div>
                <div>
                  <label className="text-cream/60 text-sm font-body block mb-1">Phone *</label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full px-4 py-2.5 bg-brown-dark/50 border border-gold/20 rounded-lg text-cream focus:outline-none focus:border-gold/50"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-cream/60 text-sm font-body block mb-1">Event Type</label>
                  <select
                    value={form.eventType}
                    onChange={(e) => setForm({ ...form, eventType: e.target.value })}
                    className="w-full px-4 py-2.5 bg-brown-dark/50 border border-gold/20 rounded-lg text-cream focus:outline-none focus:border-gold/50"
                  >
                    {eventTypes.map((t) => <option key={t} value={t} className="bg-brown-dark">{t}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-cream/60 text-sm font-body block mb-1">Guest Count</label>
                  <input
                    type="number"
                    value={form.guests}
                    onChange={(e) => setForm({ ...form, guests: e.target.value })}
                    className="w-full px-4 py-2.5 bg-brown-dark/50 border border-gold/20 rounded-lg text-cream focus:outline-none focus:border-gold/50"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-cream/60 text-sm font-body block mb-1">Event Date</label>
                  <input
                    type="date"
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="w-full px-4 py-2.5 bg-brown-dark/50 border border-gold/20 rounded-lg text-cream focus:outline-none focus:border-gold/50"
                  />
                </div>
                <div>
                  <label className="text-cream/60 text-sm font-body block mb-1">Budget Range</label>
                  <input
                    type="text"
                    placeholder="e.g. ₹50,000 - ₹1,00,000"
                    value={form.budget}
                    onChange={(e) => setForm({ ...form, budget: e.target.value })}
                    className="w-full px-4 py-2.5 bg-brown-dark/50 border border-gold/20 rounded-lg text-cream focus:outline-none focus:border-gold/50"
                  />
                </div>
              </div>
              <div>
                <label className="text-cream/60 text-sm font-body block mb-1">Special Requirements</label>
                <textarea
                  rows={3}
                  value={form.requirements}
                  onChange={(e) => setForm({ ...form, requirements: e.target.value })}
                  placeholder="Decoration, catering preferences, seating, etc."
                  className="w-full px-4 py-2.5 bg-brown-dark/50 border border-gold/20 rounded-lg text-cream focus:outline-none focus:border-gold/50"
                />
              </div>
              <button type="submit" className="btn-gold w-full flex items-center justify-center gap-2">
                <Calendar size={18} /> Submit Booking & Send WhatsApp
              </button>
            </form>
          </ScrollReveal>
        </div>
      </section>

      <AnimatePresence>
        {submitted && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-24 left-1/2 -translate-x-1/2 z-[70] glass-card px-6 py-4 flex items-center gap-3"
          >
            <Check className="text-green-500" size={24} />
            <span className="text-cream font-body">Booking submitted! Check WhatsApp to confirm.</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
