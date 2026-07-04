import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Phone, MapPin, Clock, Star, MessageCircle, Navigation, Check, Instagram, Facebook } from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'
import { supabase, RESTAURANT } from '../lib/supabase'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.message) return

    await supabase.from('contact_messages').insert({
      name: form.name,
      email: form.email,
      phone: form.phone,
      message: form.message,
    })

    setSubmitted(true)
    setForm({ name: '', email: '', phone: '', message: '' })
    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <div className="bg-primary min-h-screen pt-20">
      {/* Hero */}
      <section className="relative h-[40vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="/images/gallery/collage2.webp" alt="" className="w-full h-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/60 via-primary/70 to-primary" />
        </div>
        <div className="relative z-10 text-center px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span className="text-gold text-sm tracking-[0.3em] font-body">GET IN TOUCH</span>
            <h1 className="font-display text-4xl md:text-6xl font-bold mt-3">Contact <span className="gold-text">Us</span></h1>
          </motion.div>
        </div>
      </section>

      {/* Info Cards */}
      <section className="section-padding">
        <div className="container-luxury">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {[
              { icon: Phone, title: 'Call Us', value: RESTAURANT.phone, link: `tel:${RESTAURANT.phoneRaw}` },
              { icon: MapPin, title: 'Visit Us', value: 'Bokaro Steel City, Jharkhand', link: RESTAURANT.mapsUrl },
              { icon: Clock, title: 'Open Hours', value: RESTAURANT.hours, link: null },
              { icon: Star, title: 'Rating', value: `${RESTAURANT.rating} ★ (${RESTAURANT.reviews}+ Reviews)`, link: null },
            ].map((item, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className="glass-card p-6 text-center hover:border-gold/50 transition-all hover:-translate-y-2">
                  <div className="w-14 h-14 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4">
                    <item.icon className="text-gold" size={24} />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-cream mb-1">{item.title}</h3>
                  {item.link ? (
                    <a href={item.link} target={item.link.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="text-cream/60 text-sm font-body hover:text-gold transition-colors">
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-cream/60 text-sm font-body">{item.value}</p>
                  )}
                </div>
              </ScrollReveal>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Map */}
            <ScrollReveal>
              <div className="glass-card p-2 rounded-2xl overflow-hidden h-full min-h-[400px]">
                {/* <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3655.1140471898225!2d86.11432687402257!3d23.636086393157814!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f4238ec602003b%3A0xa69820eebd18e51!2sDine%20%26%20Delight%7CA%20Fine%20Dining%20Restaurant%20%26%20Banquet%20%7C%20Best%20Restaurant%20in%20Bokaro%20%7C%20Best%20Restaurant%20in%20Bari%20Co-operative!5e0!3m2!1sen!2sin!4v1783147703184!5m2!1sen!2sin" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: '380px', borderRadius: '1rem' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Dine & Delight Location"
                /> */}
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3655.1140471898225!2d86.11432687402257!3d23.636086393157814!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f4238ec602003b%3A0xa69820eebd18e51!2sDine%20%26%20Delight%7CA%20Fine%20Dining%20Restaurant%20%26%20Banquet%20%7C%20Best%20Restaurant%20in%20Bokaro%20%7C%20Best%20Restaurant%20in%20Bari%20Co-operative!5e0!3m2!1sen!2sin!4v1783147703184!5m2!1sen!2sin"
                  width="100%"
                  height="450"
                  style={{ border: 0, minHeight: '400px', borderRadius: '1rem' }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Dine & Delight Location Map"
                />
              </div>
            </ScrollReveal>

            {/* Contact Form */}
            <ScrollReveal delay={0.1}>
              <form onSubmit={handleSubmit} className="glass-card p-8 space-y-4">
                <h3 className="font-display text-2xl font-bold gold-text mb-4">Send a Message</h3>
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
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-cream/60 text-sm font-body block mb-1">Email</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-4 py-2.5 bg-brown-dark/50 border border-gold/20 rounded-lg text-cream focus:outline-none focus:border-gold/50"
                    />
                  </div>
                  <div>
                    <label className="text-cream/60 text-sm font-body block mb-1">Phone</label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full px-4 py-2.5 bg-brown-dark/50 border border-gold/20 rounded-lg text-cream focus:outline-none focus:border-gold/50"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-cream/60 text-sm font-body block mb-1">Message *</label>
                  <textarea
                    required
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-4 py-2.5 bg-brown-dark/50 border border-gold/20 rounded-lg text-cream focus:outline-none focus:border-gold/50"
                  />
                </div>
                <button type="submit" className="btn-gold w-full">Send Message</button>
              </form>
            </ScrollReveal>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mt-12">
            <a href={RESTAURANT.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-gold flex items-center gap-2">
              <MessageCircle size={18} /> WhatsApp Chat
            </a>
            <a href={`tel:${RESTAURANT.phoneRaw}`} className="btn-outline-gold flex items-center gap-2">
              <Phone size={18} /> Call Now
            </a>
            <a href={RESTAURANT.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn-outline-gold flex items-center gap-2">
              <Navigation size={18} /> Get Directions
            </a>
          </div>

          {/* Social Links */}
          <div className="flex justify-center gap-4 mt-8">
            <a href="#" className="w-12 h-12 rounded-full glass-card flex items-center justify-center hover:border-gold transition-colors">
              <Instagram className="text-gold" size={22} />
            </a>
            <a href="#" className="w-12 h-12 rounded-full glass-card flex items-center justify-center hover:border-gold transition-colors">
              <Facebook className="text-gold" size={22} />
            </a>
            <a href={RESTAURANT.whatsapp} target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full glass-card flex items-center justify-center hover:border-gold transition-colors">
              <MessageCircle className="text-gold" size={22} />
            </a>
          </div>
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
            <span className="text-cream font-body">Message sent! We'll get back to you soon.</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
