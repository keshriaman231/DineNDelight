import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { User, LogOut, Calendar, ShoppingBag, Phone, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import type { TableBooking, Order } from '../types'

export default function Profile() {
  const [session, setSession] = useState<any>(null)
  const [phone, setPhone] = useState('')
  const [otpSent, setOtpSent] = useState(false)
  const [otp, setOtp] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [bookings, setBookings] = useState<TableBooking[]>([])
  const [orders, setOrders] = useState<Order[]>([])
  const [activeTab, setActiveTab] = useState('bookings')

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
    })

    return () => subscription.unsubscribe()
  }, [])

  useEffect(() => {
    if (!session) return
    (async () => {
      const { data: bookingData } = await supabase.from('table_bookings').select('*').order('created_at', { ascending: false })
      if (bookingData) setBookings(bookingData)
      const { data: orderData } = await supabase.from('orders').select('*').order('created_at', { ascending: false })
      if (orderData) setOrders(orderData)
    })()
  }, [session])

  const sendOtp = async () => {
    setLoading(true)
    setError('')
    const { error } = await supabase.auth.signInWithOtp({
      phone: `+${phone}`,
    })
    setLoading(false)
    if (error) {
      setError(error.message)
    } else {
      setOtpSent(true)
    }
  }

  const verifyOtp = async () => {
    setLoading(true)
    setError('')
    const { error } = await supabase.auth.verifyOtp({
      phone: `+${phone}`,
      token: otp,
      type: 'sms',
    })
    setLoading(false)
    if (error) {
      setError(error.message)
    }
  }

  const logout = async () => {
    await supabase.auth.signOut()
    setSession(null)
    setPhone('')
    setOtp('')
    setOtpSent(false)
  }

  if (!session) {
    return (
      <div className="bg-primary min-h-screen pt-20 flex items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-8 max-w-md w-full"
        >
          <div className="text-center mb-6">
            <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4">
              <User className="text-gold" size={32} />
            </div>
            <h2 className="font-display text-2xl font-bold gold-text">Sign In</h2>
            <p className="text-cream/60 text-sm font-body mt-2">Enter your phone number to receive an OTP</p>
          </div>

          {error && <div className="text-red-400 text-sm text-center mb-4">{error}</div>}

          {!otpSent ? (
            <div className="space-y-4">
              <div>
                <label className="text-cream/60 text-sm font-body block mb-1">Phone Number (with country code)</label>
                <input
                  type="tel"
                  placeholder="91XXXXXXXXXX"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-2.5 bg-brown-dark/50 border border-gold/20 rounded-lg text-cream focus:outline-none focus:border-gold/50"
                />
              </div>
              <button onClick={sendOtp} disabled={loading || !phone} className="btn-gold w-full disabled:opacity-50">
                {loading ? 'Sending...' : 'Send OTP'}
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <label className="text-cream/60 text-sm font-body block mb-1">Enter OTP</label>
                <input
                  type="text"
                  placeholder="6-digit code"
                  maxLength={6}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="w-full px-4 py-2.5 bg-brown-dark/50 border border-gold/20 rounded-lg text-cream text-center text-2xl tracking-widest focus:outline-none focus:border-gold/50"
                />
              </div>
              <button onClick={verifyOtp} disabled={loading || !otp} className="btn-gold w-full disabled:opacity-50">
                {loading ? 'Verifying...' : 'Verify OTP'}
              </button>
              <button onClick={() => setOtpSent(false)} className="text-cream/50 text-sm hover:text-gold transition-colors w-full text-center">
                Change phone number
              </button>
            </div>
          )}
        </motion.div>
      </div>
    )
  }

  return (
    <div className="bg-primary min-h-screen pt-20">
      <section className="section-padding">
        <div className="container-luxury">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="font-display text-3xl md:text-4xl font-bold gold-text">My Profile</h1>
              <p className="text-cream/60 text-sm font-body mt-1">Manage your bookings and orders</p>
            </div>
            <button onClick={logout} className="btn-outline-gold flex items-center gap-2">
              <LogOut size={18} /> Logout
            </button>
          </div>

          <div className="flex gap-4 mb-8">
            <button
              onClick={() => setActiveTab('bookings')}
              className={`px-6 py-2.5 rounded-full text-sm font-body transition-all flex items-center gap-2 ${
                activeTab === 'bookings' ? 'bg-gold text-primary font-semibold' : 'glass text-cream/70'
              }`}
            >
              <Calendar size={16} /> Bookings
            </button>
            <button
              onClick={() => setActiveTab('orders')}
              className={`px-6 py-2.5 rounded-full text-sm font-body transition-all flex items-center gap-2 ${
                activeTab === 'orders' ? 'bg-gold text-primary font-semibold' : 'glass text-cream/70'
              }`}
            >
              <ShoppingBag size={16} /> Orders
            </button>
          </div>

          {activeTab === 'bookings' && (
            <div className="space-y-4">
              {bookings.length === 0 ? (
                <div className="text-center text-cream/50 py-20">
                  <Calendar size={48} className="mx-auto mb-4 text-gold/30" />
                  <p>No bookings yet</p>
                  <Link to="/book-table" className="btn-gold mt-4 inline-block">Book a Table</Link>
                </div>
              ) : (
                bookings.map((booking) => (
                  <div key={booking.id} className="glass-card p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <h3 className="font-display text-lg text-cream">{booking.name}</h3>
                      <p className="text-cream/60 text-sm font-body">{booking.booking_date} at {booking.booking_time} · {booking.guests} guests</p>
                      {booking.special_request && <p className="text-cream/40 text-xs mt-1">{booking.special_request}</p>}
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-body capitalize ${
                      booking.status === 'confirmed' ? 'bg-green-500/20 text-green-400' :
                      booking.status === 'rejected' ? 'bg-red-500/20 text-red-400' :
                      'bg-gold/20 text-gold'
                    }`}>
                      {booking.status}
                    </span>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="space-y-4">
              {orders.length === 0 ? (
                <div className="text-center text-cream/50 py-20">
                  <ShoppingBag size={48} className="mx-auto mb-4 text-gold/30" />
                  <p>No orders yet</p>
                  <Link to="/menu" className="btn-gold mt-4 inline-block">Browse Menu</Link>
                </div>
              ) : (
                orders.map((order) => (
                  <div key={order.id} className="glass-card p-5">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-3">
                      <div>
                        <h3 className="font-display text-lg text-cream">Order #{order.id.slice(0, 8)}</h3>
                        <p className="text-cream/60 text-sm font-body">{new Date(order.created_at).toLocaleDateString()}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-gold font-body font-semibold">₹{order.total}</span>
                        <span className={`px-3 py-1 rounded-full text-xs font-body capitalize ${
                          order.status === 'delivered' ? 'bg-green-500/20 text-green-400' :
                          order.status === 'cancelled' ? 'bg-red-500/20 text-red-400' :
                          'bg-gold/20 text-gold'
                        }`}>
                          {order.status}
                        </span>
                      </div>
                    </div>
                    <div className="text-cream/50 text-sm font-body">
                      {(order.items as any[]).map((item, i) => (
                        <span key={i}>{item.name} x{item.quantity}{i < (order.items as any[]).length - 1 ? ', ' : ''}</span>
                      ))}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
