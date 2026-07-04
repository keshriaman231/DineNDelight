import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { LayoutDashboard, Utensils, Calendar, ShoppingBag, Star, TrendingUp, DollarSign, Users, Plus, Edit, Trash2, X, Check } from 'lucide-react'
import { supabase } from '../lib/supabase'
import type { MenuItem, TableBooking, BanquetBooking, Order, Testimonial } from '../types'

type Tab = 'dashboard' | 'menu' | 'bookings' | 'orders' | 'testimonials'

export default function Admin() {
  const [tab, setTab] = useState<Tab>('dashboard')
  const [session, setSession] = useState<any>(null)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [authError, setAuthError] = useState('')
  const [loading, setLoading] = useState(false)

  const [menuItems, setMenuItems] = useState<MenuItem[]>([])
  const [tableBookings, setTableBookings] = useState<TableBooking[]>([])
  const [banquetBookings, setBanquetBookings] = useState<BanquetBooking[]>([])
  const [orders, setOrders] = useState<Order[]>([])
  const [testimonials, setTestimonials] = useState<Testimonial[]>([])
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null)
  const [showAddMenu, setShowAddMenu] = useState(false)

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => setSession(session))
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, s) => setSession(s))
    return () => subscription.unsubscribe()
  }, [])

  useEffect(() => {
    if (!session) return
    fetchAll()
  }, [session])

  const fetchAll = async () => {
    const [{ data: menu }, { data: bookings }, { data: banquets }, { data: ords }, { data: tests }] = await Promise.all([
      supabase.from('menu_items').select('*').order('sort_order'),
      supabase.from('table_bookings').select('*').order('created_at', { ascending: false }),
      supabase.from('banquet_bookings').select('*').order('created_at', { ascending: false }),
      supabase.from('orders').select('*').order('created_at', { ascending: false }),
      supabase.from('testimonials').select('*').order('created_at', { ascending: false }),
    ])
    if (menu) setMenuItems(menu)
    if (bookings) setTableBookings(bookings)
    if (banquets) setBanquetBookings(banquets)
    if (ords) setOrders(ords)
    if (tests) setTestimonials(tests)
  }

  const signIn = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setAuthError('')
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    setLoading(false)
    if (error) setAuthError(error.message)
  }

  const updateBookingStatus = async (id: string, status: string, table: 'table_bookings' | 'banquet_bookings') => {
    await supabase.from(table).update({ status }).eq('id', id)
    fetchAll()
  }

  const updateOrderStatus = async (id: string, status: string) => {
    await supabase.from('orders').update({ status }).eq('id', id)
    fetchAll()
  }

  const deleteMenuItem = async (id: string) => {
    await supabase.from('menu_items').delete().eq('id', id)
    fetchAll()
  }

  const saveMenuItem = async (item: Partial<MenuItem>) => {
    if (editingItem) {
      await supabase.from('menu_items').update(item).eq('id', editingItem.id)
    } else {
      await supabase.from('menu_items').insert({ ...item, is_active: true, sort_order: 0 })
    }
    setEditingItem(null)
    setShowAddMenu(false)
    fetchAll()
  }

  const deleteTestimonial = async (id: string) => {
    await supabase.from('testimonials').delete().eq('id', id)
    fetchAll()
  }

  if (!session) {
    return (
      <div className="bg-primary min-h-screen pt-20 flex items-center justify-center px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-8 max-w-md w-full">
          <div className="text-center mb-6">
            <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4">
              <LayoutDashboard className="text-gold" size={32} />
            </div>
            <h2 className="font-display text-2xl font-bold gold-text">Admin Login</h2>
          </div>
          {authError && <div className="text-red-400 text-sm text-center mb-4">{authError}</div>}
          <form onSubmit={signIn} className="space-y-4">
            <div>
              <label className="text-cream/60 text-sm font-body block mb-1">Email</label>
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-4 py-2.5 bg-brown-dark/50 border border-gold/20 rounded-lg text-cream focus:outline-none focus:border-gold/50" />
            </div>
            <div>
              <label className="text-cream/60 text-sm font-body block mb-1">Password</label>
              <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-4 py-2.5 bg-brown-dark/50 border border-gold/20 rounded-lg text-cream focus:outline-none focus:border-gold/50" />
            </div>
            <button type="submit" disabled={loading} className="btn-gold w-full disabled:opacity-50">{loading ? 'Signing in...' : 'Sign In'}</button>
          </form>
        </motion.div>
      </div>
    )
  }

  const todayOrders = orders.filter((o) => new Date(o.created_at).toDateString() === new Date().toDateString())
  const todayRevenue = todayOrders.reduce((sum, o) => sum + o.total, 0)
  const pendingBookings = tableBookings.filter((b) => b.status === 'pending').length + banquetBookings.filter((b) => b.status === 'pending').length

  const tabs = [
    { id: 'dashboard' as Tab, label: 'Dashboard', icon: LayoutDashboard },
    { id: 'menu' as Tab, label: 'Menu', icon: Utensils },
    { id: 'bookings' as Tab, label: 'Bookings', icon: Calendar },
    { id: 'orders' as Tab, label: 'Orders', icon: ShoppingBag },
    { id: 'testimonials' as Tab, label: 'Reviews', icon: Star },
  ]

  return (
    <div className="bg-primary min-h-screen pt-20">
      <div className="container-luxury px-6 py-8">
        <h1 className="font-display text-3xl font-bold gold-text mb-6">Admin Panel</h1>

        <div className="flex gap-2 overflow-x-auto scrollbar-hide mb-8 pb-2">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`px-5 py-2.5 rounded-full text-sm font-body whitespace-nowrap transition-all flex items-center gap-2 ${
                tab === t.id ? 'bg-gold text-primary font-semibold' : 'glass text-cream/70 hover:text-gold'
              }`}
            >
              <t.icon size={16} /> {t.label}
            </button>
          ))}
        </div>

        {/* Dashboard */}
        {tab === 'dashboard' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: ShoppingBag, label: "Today's Orders", value: todayOrders.length, color: 'text-gold' },
              { icon: DollarSign, label: "Today's Revenue", value: `₹${todayRevenue}`, color: 'text-green-400' },
              { icon: Calendar, label: 'Pending Bookings', value: pendingBookings, color: 'text-orange-400' },
              { icon: Users, label: 'Total Orders', value: orders.length, color: 'text-blue-400' },
            ].map((stat, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="glass-card p-6">
                <div className="flex items-center justify-between mb-3">
                  <stat.icon className={stat.color} size={28} />
                  <TrendingUp className="text-cream/20" size={20} />
                </div>
                <div className="font-display text-3xl font-bold text-cream">{stat.value}</div>
                <div className="text-cream/50 text-sm font-body mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Menu Management */}
        {tab === 'menu' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="font-display text-xl font-bold text-cream">Menu Items ({menuItems.length})</h2>
              <button onClick={() => { setEditingItem(null); setShowAddMenu(true) }} className="btn-gold text-sm flex items-center gap-2">
                <Plus size={16} /> Add Item
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {menuItems.map((item) => (
                <div key={item.id} className="glass-card p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-body font-semibold text-cream">{item.name}</h3>
                      <p className="text-cream/50 text-xs">{item.category}</p>
                    </div>
                    <span className={`w-4 h-4 rounded-sm border-2 ${item.is_veg ? 'border-green-500' : 'border-red-500'}`} />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gold font-body font-semibold">₹{item.price_full}</span>
                    <div className="flex gap-2">
                      <button onClick={() => { setEditingItem(item); setShowAddMenu(true) }} className="text-cream/60 hover:text-gold"><Edit size={16} /></button>
                      <button onClick={() => deleteMenuItem(item.id)} className="text-cream/60 hover:text-red-500"><Trash2 size={16} /></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {showAddMenu && (
              <MenuFormModal
                item={editingItem}
                onSave={saveMenuItem}
                onClose={() => { setShowAddMenu(false); setEditingItem(null) }}
              />
            )}
          </div>
        )}

        {/* Bookings */}
        {tab === 'bookings' && (
          <div className="space-y-8">
            <div>
              <h2 className="font-display text-xl font-bold text-cream mb-4">Table Bookings ({tableBookings.length})</h2>
              <div className="space-y-3">
                {tableBookings.map((b) => (
                  <div key={b.id} className="glass-card p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <h3 className="font-body font-semibold text-cream">{b.name} · {b.phone}</h3>
                      <p className="text-cream/50 text-sm">{b.booking_date} at {b.booking_time} · {b.guests} guests</p>
                      {b.special_request && <p className="text-cream/40 text-xs mt-1">{b.special_request}</p>}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`px-3 py-1 rounded-full text-xs capitalize ${b.status === 'confirmed' ? 'bg-green-500/20 text-green-400' : b.status === 'rejected' ? 'bg-red-500/20 text-red-400' : 'bg-gold/20 text-gold'}`}>{b.status}</span>
                      <button onClick={() => updateBookingStatus(b.id, 'confirmed', 'table_bookings')} className="text-green-400 hover:bg-green-500/10 p-1.5 rounded"><Check size={16} /></button>
                      <button onClick={() => updateBookingStatus(b.id, 'rejected', 'table_bookings')} className="text-red-400 hover:bg-red-500/10 p-1.5 rounded"><X size={16} /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-cream mb-4">Banquet Bookings ({banquetBookings.length})</h2>
              <div className="space-y-3">
                {banquetBookings.map((b) => (
                  <div key={b.id} className="glass-card p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <h3 className="font-body font-semibold text-cream">{b.name} · {b.phone}</h3>
                      <p className="text-cream/50 text-sm">{b.event_type} · {b.event_date} · {b.guests} guests</p>
                      {b.budget && <p className="text-cream/40 text-xs mt-1">Budget: {b.budget}</p>}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`px-3 py-1 rounded-full text-xs capitalize ${b.status === 'confirmed' ? 'bg-green-500/20 text-green-400' : b.status === 'rejected' ? 'bg-red-500/20 text-red-400' : 'bg-gold/20 text-gold'}`}>{b.status}</span>
                      <button onClick={() => updateBookingStatus(b.id, 'confirmed', 'banquet_bookings')} className="text-green-400 hover:bg-green-500/10 p-1.5 rounded"><Check size={16} /></button>
                      <button onClick={() => updateBookingStatus(b.id, 'rejected', 'banquet_bookings')} className="text-red-400 hover:bg-red-500/10 p-1.5 rounded"><X size={16} /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Orders */}
        {tab === 'orders' && (
          <div>
            <h2 className="font-display text-xl font-bold text-cream mb-4">Orders ({orders.length})</h2>
            <div className="space-y-3">
              {orders.map((o) => (
                <div key={o.id} className="glass-card p-4">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-2">
                    <div>
                      <h3 className="font-body font-semibold text-cream">{o.customer_name} · {o.customer_phone}</h3>
                      <p className="text-cream/50 text-sm">{new Date(o.created_at).toLocaleString()}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-gold font-body font-semibold">₹{o.total}</span>
                      <span className="text-cream/50 text-xs capitalize">{o.payment_method}</span>
                    </div>
                  </div>
                  <div className="text-cream/60 text-sm font-body mb-3">
                    {(o.items as any[]).map((item, i) => (
                      <span key={i}>{item.name} x{item.quantity}{i < (o.items as any[]).length - 1 ? ', ' : ''}</span>
                    ))}
                  </div>
                  <div className="flex gap-2 flex-wrap">
                    {['pending', 'preparing', 'ready', 'delivered', 'cancelled'].map((status) => (
                      <button
                        key={status}
                        onClick={() => updateOrderStatus(o.id, status)}
                        className={`px-3 py-1 rounded-full text-xs font-body capitalize transition-all ${
                          o.status === status ? 'bg-gold text-primary font-semibold' : 'glass text-cream/60 hover:text-gold'
                        }`}
                      >
                        {status}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Testimonials */}
        {tab === 'testimonials' && (
          <div>
            <h2 className="font-display text-xl font-bold text-cream mb-4">Reviews ({testimonials.length})</h2>
            <div className="space-y-3">
              {testimonials.map((t) => (
                <div key={t.id} className="glass-card p-4 flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-body font-semibold text-cream">{t.name}</h3>
                      <span className="text-gold text-sm">{'★'.repeat(t.rating)}</span>
                    </div>
                    <p className="text-cream/60 text-sm font-body">{t.review}</p>
                  </div>
                  <button onClick={() => deleteTestimonial(t.id)} className="text-cream/60 hover:text-red-500 shrink-0"><Trash2 size={16} /></button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function MenuFormModal({ item, onSave, onClose }: { item: MenuItem | null; onSave: (item: Partial<MenuItem>) => void; onClose: () => void }) {
  const [form, setForm] = useState({
    name: item?.name || '',
    category: item?.category || 'Starters',
    price_full: item?.price_full?.toString() || '',
    price_half: item?.price_half?.toString() || '',
    description: item?.description || '',
    is_veg: item?.is_veg ?? true,
    is_popular: item?.is_popular ?? false,
  })

  const categories = ['Starters', 'Chinese', 'Soups', 'Indian Tandoor', 'Continental', 'Veg Main Course', 'Non-Veg Main Course', 'Dal', 'Breads', 'Sides', 'Beverages']

  return (
    <div className="fixed inset-0 z-[60] bg-primary/80 flex items-center justify-center p-6" onClick={onClose}>
      <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="glass-card p-8 max-w-md w-full" onClick={(e) => e.stopPropagation()}>
        <h3 className="font-display text-xl font-bold gold-text mb-4">{item ? 'Edit Item' : 'Add Menu Item'}</h3>
        <div className="space-y-4">
          <input type="text" placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-4 py-2.5 bg-brown-dark/50 border border-gold/20 rounded-lg text-cream focus:outline-none focus:border-gold/50" />
          <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full px-4 py-2.5 bg-brown-dark/50 border border-gold/20 rounded-lg text-cream focus:outline-none focus:border-gold/50">
            {categories.map((c) => <option key={c} value={c} className="bg-brown-dark">{c}</option>)}
          </select>
          <div className="grid grid-cols-2 gap-3">
            <input type="number" placeholder="Price (Full)" value={form.price_full} onChange={(e) => setForm({ ...form, price_full: e.target.value })} className="px-4 py-2.5 bg-brown-dark/50 border border-gold/20 rounded-lg text-cream focus:outline-none focus:border-gold/50" />
            <input type="number" placeholder="Price (Half)" value={form.price_half} onChange={(e) => setForm({ ...form, price_half: e.target.value })} className="px-4 py-2.5 bg-brown-dark/50 border border-gold/20 rounded-lg text-cream focus:outline-none focus:border-gold/50" />
          </div>
          <textarea placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={2} className="w-full px-4 py-2.5 bg-brown-dark/50 border border-gold/20 rounded-lg text-cream focus:outline-none focus:border-gold/50" />
          <div className="flex gap-4">
            <label className="flex items-center gap-2 text-cream/70 text-sm cursor-pointer">
              <input type="checkbox" checked={form.is_veg} onChange={(e) => setForm({ ...form, is_veg: e.target.checked })} className="accent-gold" /> Veg
            </label>
            <label className="flex items-center gap-2 text-cream/70 text-sm cursor-pointer">
              <input type="checkbox" checked={form.is_popular} onChange={(e) => setForm({ ...form, is_popular: e.target.checked })} className="accent-gold" /> Popular
            </label>
          </div>
          <button onClick={() => onSave({ ...form, price_full: parseInt(form.price_full) || 0, price_half: form.price_half ? parseInt(form.price_half) : null })} className="btn-gold w-full">Save</button>
        </div>
      </motion.div>
    </div>
  )
}
