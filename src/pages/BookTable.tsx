import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, Calendar, Users, Clock } from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'
import { supabase, RESTAURANT } from '../lib/supabase'

const timeSlots = ['11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM', '6:00 PM', '7:00 PM', '8:00 PM', '9:00 PM', '10:00 PM']

export default function BookTable() {
  const [form, setForm] = useState({ name: '', phone: '', guests: '2', date: '', time: '7:00 PM', specialRequest: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.phone || !form.date) return

    await supabase.from('table_bookings').insert({
      name: form.name,
      phone: form.phone,
      guests: parseInt(form.guests),
      booking_date: form.date,
      booking_time: form.time,
      special_request: form.specialRequest,
      status: 'pending',
    })

    let msg = `*Table Booking Request*\n\n`
    msg += `*Name:* ${form.name}\n`
    msg += `*Phone:* ${form.phone}\n`
    msg += `*Guests:* ${form.guests}\n`
    msg += `*Date:* ${form.date}\n`
    msg += `*Time:* ${form.time}\n`
    if (form.specialRequest) msg += `*Special Request:* ${form.specialRequest}\n`

    window.open(`${RESTAURANT.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank')
    setSubmitted(true)
    setForm({ name: '', phone: '', guests: '2', date: '', time: '7:00 PM', specialRequest: '' })
    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <div className="bg-primary min-h-screen pt-20">
      <section className="relative h-[40vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="/images/gallery/collage.webp" alt="" className="w-full h-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/60 via-primary/70 to-primary" />
        </div>
        <div className="relative z-10 text-center px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <Calendar className="text-gold mx-auto mb-4" size={48} />
            <span className="text-gold text-sm tracking-[0.3em] font-body">RESERVATION</span>
            <h1 className="font-display text-4xl md:text-6xl font-bold mt-3">Book a <span className="gold-text">Table</span></h1>
            <p className="text-cream/70 mt-4 font-body max-w-2xl mx-auto">Reserve your table for an unforgettable dining experience.</p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-luxury max-w-2xl">
          <ScrollReveal>
            <form onSubmit={handleSubmit} className="glass-card p-8 space-y-5">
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

              <div>
                <label className="text-cream/60 text-sm font-body block mb-1">Number of Guests</label>
                <div className="flex items-center gap-3">
                  <Users className="text-gold" size={20} />
                  <select
                    value={form.guests}
                    onChange={(e) => setForm({ ...form, guests: e.target.value })}
                    className="flex-1 px-4 py-2.5 bg-brown-dark/50 border border-gold/20 rounded-lg text-cream focus:outline-none focus:border-gold/50"
                  >
                    {['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '10+'].map((n) => (
                      <option key={n} value={n} className="bg-brown-dark">{n} {n === '1' ? 'Guest' : 'Guests'}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-cream/60 text-sm font-body block mb-1">Date *</label>
                  <input
                    type="date"
                    required
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="w-full px-4 py-2.5 bg-brown-dark/50 border border-gold/20 rounded-lg text-cream focus:outline-none focus:border-gold/50"
                  />
                </div>
                <div>
                  <label className="text-cream/60 text-sm font-body block mb-1">Time</label>
                  <select
                    value={form.time}
                    onChange={(e) => setForm({ ...form, time: e.target.value })}
                    className="w-full px-4 py-2.5 bg-brown-dark/50 border border-gold/20 rounded-lg text-cream focus:outline-none focus:border-gold/50"
                  >
                    {timeSlots.map((t) => (
                      <option key={t} value={t} className="bg-brown-dark">{t}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="text-cream/60 text-sm font-body block mb-1">Special Request</label>
                <textarea
                  rows={3}
                  value={form.specialRequest}
                  onChange={(e) => setForm({ ...form, specialRequest: e.target.value })}
                  placeholder="Window seat, birthday celebration, anniversary, etc."
                  className="w-full px-4 py-2.5 bg-brown-dark/50 border border-gold/20 rounded-lg text-cream focus:outline-none focus:border-gold/50"
                />
              </div>

              <button type="submit" className="btn-gold w-full flex items-center justify-center gap-2">
                <Clock size={18} /> Confirm Booking & Send WhatsApp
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
            <span className="text-cream font-body">Booking confirmed! Check WhatsApp for details.</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
