import { useEffect, useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, ShoppingCart, X, Plus, Minus, Heart, Leaf, Drumstick, Check } from 'lucide-react'
import { supabase, RESTAURANT } from '../lib/supabase'
import type { MenuItem, CartItem } from '../types'

const categories = ['All', 'Starters', 'Chinese', 'Soups', 'Indian Tandoor', 'Continental', 'Veg Main Course', 'Non-Veg Main Course', 'Dal', 'Breads', 'Sides', 'Beverages']
const filterChips = ['All', 'Veg', 'Non-Veg', 'Popular']

const foodImages: Record<string, string> = {
  // Starters
  'Paneer Tikka': 'https://images.pexels.com/photos/1117862/pexels-photo-1117862.jpeg?auto=compress&cs=tinysrgb&w=400',
  'Chicken Tikka': 'https://images.pexels.com/photos/2293379/pexels-photo-2293379.jpeg?auto=compress&cs=tinysrgb&w=400',
  'Veg Manchurian': 'https://images.pexels.com/photos/6213441/pexels-photo-6213441.jpeg?auto=compress&cs=tinysrgb&w=400',
  'Chicken 65': 'https://images.pexels.com/photos/60616/chicken-51-1299x764-nuggets-60616.jpeg?auto=compress&cs=tinysrgb&w=400',
  'Hara Bhara Kabab': 'https://images.pexels.com/photos/32857540/pexels-photo-32857540.jpeg?auto=compress&cs=tinysrgb&w=400',
  'Fish Amritsari': 'https://images.pexels.com/photos/3296434/pexels-photo-3296434.jpeg?auto=compress&cs=tinysrgb&w=400',
  'Crispy Corn': 'https://images.pexels.com/photos/566545/pexels-photo-566545.jpeg?auto=compress&cs=tinysrgb&w=400',
  'Drumstick Chicken': 'https://images.pexels.com/photos/2338407/pexels-photo-2338407.jpeg?auto=compress&cs=tinysrgb&w=400',
  // Chinese
  'Veg Hakka Noodles': 'https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&cs=tinysrgb&w=400',
  'Chicken Hakka Noodles': 'https://images.pexels.com/photos/2313686/pexels-photo-2313686.jpeg?auto=compress&cs=tinysrgb&w=400',
  'Veg Fried Rice': 'https://images.pexels.com/photos/723198/pexels-photo-723198.jpeg?auto=compress&cs=tinysrgb&w=400',
  'Chicken Fried Rice': 'https://images.pexels.com/photos/723198/pexels-photo-723198.jpeg?auto=compress&cs=tinysrgb&w=400',
  'Chilli Paneer': 'https://images.pexels.com/photos/32857540/pexels-photo-32857540.jpeg?auto=compress&cs=tinysrgb&w=400',
  'Chilli Chicken': 'https://images.pexels.com/photos/16244865/pexels-photo-16244865.jpeg?auto=compress&cs=tinysrgb&w=400',
  'Schezwan Noodles': 'https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&cs=tinysrgb&w=400',
  'Veg Spring Rolls': 'https://images.pexels.com/photos/5409009/pexels-photo-5409009.jpeg?auto=compress&cs=tinysrgb&w=400',
  // Soups
  'Sweet Corn Soup': 'https://images.pexels.com/photos/539451/pexels-photo-539451.jpeg?auto=compress&cs=tinysrgb&w=400',
  'Hot & Sour Soup': 'https://images.pexels.com/photos/6213793/pexels-photo-6213793.jpeg?auto=compress&cs=tinysrgb&w=400',
  'Chicken Sweet Corn Soup': 'https://images.pexels.com/photos/539451/pexels-photo-539451.jpeg?auto=compress&cs=tinysrgb&w=400',
  'Manchow Soup': 'https://images.pexels.com/photos/6213793/pexels-photo-6213793.jpeg?auto=compress&cs=tinysrgb&w=400',
  'Tomato Soup': 'https://images.pexels.com/photos/539451/pexels-photo-539451.jpeg?auto=compress&cs=tinysrgb&w=400',
  // Indian Tandoor
  'Tandoori Roti': 'https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg?auto=compress&cs=tinysrgb&w=400',
  'Butter Naan': 'https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg?auto=compress&cs=tinysrgb&w=400',
  'Garlic Naan': 'https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg?auto=compress&cs=tinysrgb&w=400',
  'Tandoori Chicken Full': 'https://images.pexels.com/photos/2293379/pexels-photo-2293379.jpeg?auto=compress&cs=tinysrgb&w=400',
  'Tandoori Chicken Half': 'https://images.pexels.com/photos/2293379/pexels-photo-2293379.jpeg?auto=compress&cs=tinysrgb&w=400',
  'Seekh Kabab': 'https://images.pexels.com/photos/32857540/pexels-photo-32857540.jpeg?auto=compress&cs=tinysrgb&w=400',
  'Paneer Tikka Masala': 'https://images.pexels.com/photos/1117862/pexels-photo-1117862.jpeg?auto=compress&cs=tinysrgb&w=400',
  // Continental
  'Margherita Pizza': 'https://images.pexels.com/photos/708587/pexels-photo-708587.jpeg?auto=compress&cs=tinysrgb&w=400',
  'Farmhouse Pizza': 'https://images.pexels.com/photos/1146760/pexels-photo-1146760.jpeg?auto=compress&cs=tinysrgb&w=400',
  'Chicken Pizza': 'https://images.pexels.com/photos/845811/pexels-photo-845811.jpeg?auto=compress&cs=tinysrgb&w=400',
  'Pasta Alfredo': 'https://images.pexels.com/photos/1437267/pexels-photo-1437267.jpeg?auto=compress&cs=tinysrgb&w=400',
  'Chicken Pasta': 'https://images.pexels.com/photos/1437267/pexels-photo-1437267.jpeg?auto=compress&cs=tinysrgb&w=400',
  'Macaroni Cheese': 'https://images.pexels.com/photos/4194646/pexels-photo-4194646.jpeg?auto=compress&cs=tinysrgb&w=400',
  // Veg Main Course
  'Paneer Butter Masala': 'https://images.pexels.com/photos/1117862/pexels-photo-1117862.jpeg?auto=compress&cs=tinysrgb&w=400',
  'Dal Makhani': 'https://images.pexels.com/photos/13934770/pexels-photo-13934770.jpeg?auto=compress&cs=tinysrgb&w=400',
  'Shahi Paneer': 'https://images.pexels.com/photos/1117862/pexels-photo-1117862.jpeg?auto=compress&cs=tinysrgb&w=400',
  'Kadai Paneer': 'https://images.pexels.com/photos/1117862/pexels-photo-1117862.jpeg?auto=compress&cs=tinysrgb&w=400',
  'Palak Paneer': 'https://images.pexels.com/photos/32857540/pexels-photo-32857540.jpeg?auto=compress&cs=tinysrgb&w=400',
  'Chana Masala': 'https://images.pexels.com/photos/13934770/pexels-photo-13934770.jpeg?auto=compress&cs=tinysrgb&w=400',
  'Aloo Gobi': 'https://images.pexels.com/photos/13934770/pexels-photo-13934770.jpeg?auto=compress&cs=tinysrgb&w=400',
  'Mix Veg Curry': 'https://images.pexels.com/photos/13934770/pexels-photo-13934770.jpeg?auto=compress&cs=tinysrgb&w=400',
  // Non-Veg Main Course
  'Butter Chicken': 'https://images.pexels.com/photos/12737656/pexels-photo-12737656.jpeg?auto=compress&cs=tinysrgb&w=400',
  'Chicken Curry': 'https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg?auto=compress&cs=tinysrgb&w=400',
  'Mutton Curry': 'https://images.pexels.com/photos/3296434/pexels-photo-3296434.jpeg?auto=compress&cs=tinysrgb&w=400',
  'Chicken Tikka Masala': 'https://images.pexels.com/photos/12737656/pexels-photo-12737656.jpeg?auto=compress&cs=tinysrgb&w=400',
  'Fish Curry': 'https://images.pexels.com/photos/3296434/pexels-photo-3296434.jpeg?auto=compress&cs=tinysrgb&w=400',
  'Egg Curry': 'https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg?auto=compress&cs=tinysrgb&w=400',
  'Chicken Korma': 'https://images.pexels.com/photos/12737656/pexels-photo-12737656.jpeg?auto=compress&cs=tinysrgb&w=400',
  // Dal
  'Dal Tadka': 'https://images.pexels.com/photos/13934770/pexels-photo-13934770.jpeg?auto=compress&cs=tinysrgb&w=400',
  'Dal Fry': 'https://images.pexels.com/photos/13934770/pexels-photo-13934770.jpeg?auto=compress&cs=tinysrgb&w=400',
  'Dal Makhani Special': 'https://images.pexels.com/photos/13934770/pexels-photo-13934770.jpeg?auto=compress&cs=tinysrgb&w=400',
  'Chana Dal': 'https://images.pexels.com/photos/13934770/pexels-photo-13934770.jpeg?auto=compress&cs=tinysrgb&w=400',
  // Breads
  'Laccha Paratha': 'https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg?auto=compress&cs=tinysrgb&w=400',
  'Cheese Naan': 'https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg?auto=compress&cs=tinysrgb&w=400',
  'Tandoori Paratha': 'https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg?auto=compress&cs=tinysrgb&w=400',
  // Sides
  'Veg Raita': 'https://images.pexels.com/photos/4198015/pexels-photo-4198015.jpeg?auto=compress&cs=tinysrgb&w=400',
  'Boondi Raita': 'https://images.pexels.com/photos/4198015/pexels-photo-4198015.jpeg?auto=compress&cs=tinysrgb&w=400',
  'Garden Salad': 'https://images.pexels.com/photos/1213710/pexels-photo-1213710.jpeg?auto=compress&cs=tinysrgb&w=400',
  'Papad Fry': 'https://images.pexels.com/photos/566545/pexels-photo-566545.jpeg?auto=compress&cs=tinysrgb&w=400',
  'Pickle': 'https://images.pexels.com/photos/566545/pexels-photo-566545.jpeg?auto=compress&cs=tinysrgb&w=400',
  // Beverages
  'Masala Chai': 'https://images.pexels.com/photos/1638280/pexels-photo-1638280.jpeg?auto=compress&cs=tinysrgb&w=400',
  'Cold Coffee': 'https://images.pexels.com/photos/885029/pexels-photo-885029.jpeg?auto=compress&cs=tinysrgb&w=400',
  'Fresh Lime Soda': 'https://images.pexels.com/photos/327022/pexels-photo-327022.jpeg?auto=compress&cs=tinysrgb&w=400',
  'Mango Lassi': 'https://images.pexels.com/photos/4198015/pexels-photo-4198015.jpeg?auto=compress&cs=tinysrgb&w=400',
  'Sweet Lassi': 'https://images.pexels.com/photos/4198015/pexels-photo-4198015.jpeg?auto=compress&cs=tinysrgb&w=400',
  'Cold Drink': 'https://images.pexels.com/photos/327022/pexels-photo-327022.jpeg?auto=compress&cs=tinysrgb&w=400',
  'Mineral Water': 'https://images.pexels.com/photos/327022/pexels-photo-327022.jpeg?auto=compress&cs=tinysrgb&w=400',
  'Hot Coffee': 'https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=400',
}

const defaultFoodImage = 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400'

export default function MenuPage() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([])
  const [loading, setLoading] = useState(true)
  const [activeCategory, setActiveCategory] = useState('All')
  const [activeFilter, setActiveFilter] = useState('All')
  const [search, setSearch] = useState('')
  const [cart, setCart] = useState<CartItem[]>([])
  const [cartOpen, setCartOpen] = useState(false)
  const [wishlist, setWishlist] = useState<string[]>([])
  const [checkout, setCheckout] = useState(false)
  const [orderForm, setOrderForm] = useState({ name: '', phone: '', address: '', notes: '', payment: 'cod' })
  const [orderPlaced, setOrderPlaced] = useState(false)

  useEffect(() => {
    supabase.from('menu_items').select('*').eq('is_active', true).order('sort_order').then(({ data, error }) => {
      if (data) setMenuItems(data)
      setLoading(false)
    })
  }, [])

  const filteredItems = useMemo(() => {
    let items = menuItems
    if (activeCategory !== 'All') items = items.filter((i) => i.category === activeCategory)
    if (activeFilter === 'Veg') items = items.filter((i) => i.is_veg)
    if (activeFilter === 'Non-Veg') items = items.filter((i) => !i.is_veg)
    if (activeFilter === 'Popular') items = items.filter((i) => i.is_popular)
    if (search) items = items.filter((i) => i.name.toLowerCase().includes(search.toLowerCase()))
    return items
  }, [menuItems, activeCategory, activeFilter, search])

  const cartTotal = cart.reduce((sum, item) => {
    const price = item.portion === 'half' && item.item.price_half ? item.item.price_half : item.item.price_full
    return sum + price * item.quantity
  }, 0)

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  const addToCart = (item: MenuItem, portion: 'full' | 'half' = 'full') => {
    setCart((prev) => {
      const existing = prev.find((c) => c.item.id === item.id && c.portion === portion)
      if (existing) {
        return prev.map((c) => c.item.id === item.id && c.portion === portion ? { ...c, quantity: c.quantity + 1 } : c)
      }
      return [...prev, { item, quantity: 1, portion }]
    })
  }

  const updateQuantity = (id: string, portion: string, delta: number) => {
    setCart((prev) => {
      return prev.map((c) => {
        if (c.item.id === id && c.portion === portion) {
          const newQty = c.quantity + delta
          return newQty > 0 ? { ...c, quantity: newQty } : c
        }
        return c
      }).filter((c) => c.quantity > 0)
    })
  }

  const removeFromCart = (id: string, portion: string) => {
    setCart((prev) => prev.filter((c) => !(c.item.id === id && c.portion === portion)))
  }

  const toggleWishlist = (id: string) => {
    setWishlist((prev) => prev.includes(id) ? prev.filter((w) => w !== id) : [...prev, id])
  }

  const generateWhatsAppMessage = () => {
    let msg = `*New Order from Dine & Delight Website*\n\n`
    msg += `*Customer:* ${orderForm.name}\n`
    msg += `*Phone:* ${orderForm.phone}\n`
    if (orderForm.address) msg += `*Address:* ${orderForm.address}\n`
    msg += `\n*Order Details:*\n`
    cart.forEach((c) => {
      const price = c.portion === 'half' && c.item.price_half ? c.item.price_half : c.item.price_full
      msg += `• ${c.item.name} (${c.portion}) x${c.quantity} = ₹${price * c.quantity}\n`
    })
    msg += `\n*Total: ₹${cartTotal}*\n`
    msg += `*Payment:* ${orderForm.payment.toUpperCase()}\n`
    if (orderForm.notes) msg += `*Notes:* ${orderForm.notes}\n`
    return encodeURIComponent(msg)
  }

  const placeOrder = async () => {
    if (!orderForm.name || !orderForm.phone) return

    const orderItems = cart.map((c) => ({
      id: c.item.id,
      name: c.item.name,
      price: c.portion === 'half' && c.item.price_half ? c.item.price_half : c.item.price_full,
      quantity: c.quantity,
    }))

    await supabase.from('orders').insert({
      customer_name: orderForm.name,
      customer_phone: orderForm.phone,
      customer_address: orderForm.address,
      items: orderItems,
      total: cartTotal,
      payment_method: orderForm.payment,
      notes: orderForm.notes,
      status: 'pending',
    })

    const waMsg = generateWhatsAppMessage()
    window.open(`${RESTAURANT.whatsapp}?text=${waMsg}`, '_blank')

    setOrderPlaced(true)
    setCart([])
    setCheckout(false)
    setTimeout(() => setOrderPlaced(false), 5000)
  }

  return (
    <div className="bg-primary min-h-screen pt-20">
      {/* Header */}
      <section className="relative py-16 overflow-hidden">
        <div className="absolute inset-0">
          <img src="/images/gallery/collage2.webp" alt="" className="w-full h-full object-cover opacity-15" />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/80 to-primary" />
        </div>
        <div className="container-luxury relative z-10 px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="text-gold text-sm tracking-[0.3em] font-body">EXPLORE</span>
            <h1 className="font-display text-4xl md:text-6xl font-bold mt-2">Our <span className="gold-text">Menu</span></h1>
            <p className="text-cream/60 mt-4 font-body max-w-2xl mx-auto">Discover our exquisite selection of dishes crafted with passion and the finest ingredients.</p>
          </motion.div>
        </div>
      </section>

      {/* Search & Filters */}
      <section className="sticky top-16 z-30 bg-primary/95 backdrop-blur-md border-b border-gold/10 py-4">
        <div className="container-luxury px-6">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <div className="relative w-full md:max-w-xs">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gold/50" size={18} />
              <input
                type="text"
                placeholder="Search dishes..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-brown-dark/50 border border-gold/20 rounded-full text-cream placeholder-cream/40 text-sm focus:outline-none focus:border-gold/50 transition-colors"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              {filterChips.map((chip) => (
                <button
                  key={chip}
                  onClick={() => setActiveFilter(chip)}
                  className={`px-4 py-1.5 rounded-full text-xs font-body transition-all ${
                    activeFilter === chip ? 'bg-gold text-primary font-semibold' : 'glass text-cream/70 hover:text-gold'
                  }`}
                >
                  {chip}
                </button>
              ))}
            </div>
            <button
              onClick={() => setCartOpen(true)}
              className="ml-auto relative btn-gold text-sm flex items-center gap-2"
            >
              <ShoppingCart size={18} />
              Cart
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </section>

      {/* Category Tabs */}
      <section className="py-6 border-b border-gold/10">
        <div className="container-luxury px-6">
          <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-body whitespace-nowrap transition-all ${
                  activeCategory === cat ? 'bg-gold text-primary font-semibold' : 'glass text-cream/70 hover:text-gold'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Items */}
      <section className="section-padding">
        <div className="container-luxury">
          {loading ? (
            <div className="text-center text-gold animate-pulse py-20">Loading menu...</div>
          ) : filteredItems.length === 0 ? (
            <div className="text-center text-cream/50 py-20">No items found.</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredItems.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.03 }}
                  className="glass-card overflow-hidden group hover:border-gold/50 transition-all duration-300"
                >
                  <div className="h-40 overflow-hidden relative">
                    <img src={foodImages[item.name] || defaultFoodImage} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" />
                    <div className="absolute top-2 left-2 flex items-center gap-2">
                      <span className={`w-4 h-4 rounded-sm border-2 flex items-center justify-center bg-primary/80 ${item.is_veg ? 'border-green-500' : 'border-red-500'}`}>
                        {item.is_veg ? <Leaf className="text-green-500" size={8} /> : <Drumstick className="text-red-500" size={8} />}
                      </span>
                      {item.is_popular && (
                        <span className="text-xs bg-gold/90 text-primary px-2 py-0.5 rounded-full font-body font-semibold">Popular</span>
                      )}
                    </div>
                    <button onClick={() => toggleWishlist(item.id)} className="absolute top-2 right-2 w-8 h-8 rounded-full bg-primary/80 flex items-center justify-center text-cream/60 hover:text-gold transition-colors">
                      <Heart size={16} fill={wishlist.includes(item.id) ? '#C89B3C' : 'none'} className={wishlist.includes(item.id) ? 'text-gold' : ''} />
                    </button>
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-lg font-semibold text-cream mb-1">{item.name}</h3>
                    {item.description && <p className="text-cream/50 text-sm font-body mb-3">{item.description}</p>}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="text-gold font-body font-semibold">₹{item.price_full}</span>
                        {item.price_half && <span className="text-cream/40 text-sm font-body">Half: ₹{item.price_half}</span>}
                      </div>
                      <div className="flex gap-2">
                        {item.price_half && (
                          <button onClick={() => addToCart(item, 'half')} className="text-xs px-3 py-1.5 rounded-full glass text-cream/70 hover:text-gold hover:border-gold/50 transition-all">
                            Half
                          </button>
                        )}
                        <button onClick={() => addToCart(item, 'full')} className="text-xs px-3 py-1.5 rounded-full bg-gold text-primary font-semibold hover:bg-gold-light transition-colors flex items-center gap-1">
                          <Plus size={14} /> Add
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Cart Drawer */}
      <AnimatePresence>
        {cartOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-primary/70 z-50"
              onClick={() => setCartOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-brown-dark z-50 flex flex-col"
            >
              <div className="flex items-center justify-between p-6 border-b border-gold/20">
                <h3 className="font-display text-xl font-bold gold-text">Your Cart</h3>
                <button onClick={() => setCartOpen(false)} className="text-cream/60 hover:text-gold">
                  <X size={24} />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-6">
                {cart.length === 0 ? (
                  <div className="text-center text-cream/50 py-20">
                    <ShoppingCart size={48} className="mx-auto mb-4 text-gold/30" />
                    <p>Your cart is empty</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {cart.map((c) => {
                      const price = c.portion === 'half' && c.item.price_half ? c.item.price_half : c.item.price_full
                      return (
                        <div key={`${c.item.id}-${c.portion}`} className="glass-card p-4 flex items-center gap-3">
                          <div className="flex-1">
                            <h4 className="text-cream font-body text-sm font-medium">{c.item.name}</h4>
                            <p className="text-gold text-xs font-body">{c.portion} · ₹{price}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <button onClick={() => updateQuantity(c.item.id, c.portion, -1)} className="w-7 h-7 rounded-full glass flex items-center justify-center text-gold hover:bg-gold/20">
                              <Minus size={14} />
                            </button>
                            <span className="text-cream font-body w-6 text-center">{c.quantity}</span>
                            <button onClick={() => updateQuantity(c.item.id, c.portion, 1)} className="w-7 h-7 rounded-full glass flex items-center justify-center text-gold hover:bg-gold/20">
                              <Plus size={14} />
                            </button>
                          </div>
                          <span className="text-gold font-body font-semibold w-16 text-right">₹{price * c.quantity}</span>
                          <button onClick={() => removeFromCart(c.item.id, c.portion)} className="text-cream/40 hover:text-red-500">
                            <X size={16} />
                          </button>
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>
              {cart.length > 0 && (
                <div className="p-6 border-t border-gold/20">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-cream/70 font-body">Total</span>
                    <span className="text-gold font-display text-2xl font-bold">₹{cartTotal}</span>
                  </div>
                  <button onClick={() => { setCheckout(true); setCartOpen(false) }} className="btn-gold w-full">
                    Checkout
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Checkout Modal */}
      <AnimatePresence>
        {checkout && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-primary/80 flex items-center justify-center p-6"
            onClick={() => setCheckout(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="glass-card p-8 max-w-md w-full max-h-[85vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="font-display text-2xl font-bold gold-text mb-6">Checkout</h3>
              <div className="space-y-4">
                <div>
                  <label className="text-cream/60 text-sm font-body block mb-1">Name *</label>
                  <input
                    type="text"
                    value={orderForm.name}
                    onChange={(e) => setOrderForm({ ...orderForm, name: e.target.value })}
                    className="w-full px-4 py-2.5 bg-brown-dark/50 border border-gold/20 rounded-lg text-cream focus:outline-none focus:border-gold/50"
                  />
                </div>
                <div>
                  <label className="text-cream/60 text-sm font-body block mb-1">Phone *</label>
                  <input
                    type="tel"
                    value={orderForm.phone}
                    onChange={(e) => setOrderForm({ ...orderForm, phone: e.target.value })}
                    className="w-full px-4 py-2.5 bg-brown-dark/50 border border-gold/20 rounded-lg text-cream focus:outline-none focus:border-gold/50"
                  />
                </div>
                <div>
                  <label className="text-cream/60 text-sm font-body block mb-1">Address</label>
                  <textarea
                    value={orderForm.address}
                    onChange={(e) => setOrderForm({ ...orderForm, address: e.target.value })}
                    rows={2}
                    className="w-full px-4 py-2.5 bg-brown-dark/50 border border-gold/20 rounded-lg text-cream focus:outline-none focus:border-gold/50"
                  />
                </div>
                <div>
                  <label className="text-cream/60 text-sm font-body block mb-1">Order Notes</label>
                  <input
                    type="text"
                    value={orderForm.notes}
                    onChange={(e) => setOrderForm({ ...orderForm, notes: e.target.value })}
                    className="w-full px-4 py-2.5 bg-brown-dark/50 border border-gold/20 rounded-lg text-cream focus:outline-none focus:border-gold/50"
                  />
                </div>
                <div>
                  <label className="text-cream/60 text-sm font-body block mb-2">Payment Method</label>
                  <div className="flex gap-2">
                    {['cod', 'upi', 'card'].map((method) => (
                      <button
                        key={method}
                        onClick={() => setOrderForm({ ...orderForm, payment: method })}
                        className={`flex-1 py-2 rounded-lg text-sm font-body transition-all ${
                          orderForm.payment === method ? 'bg-gold text-primary font-semibold' : 'glass text-cream/70'
                        }`}
                      >
                        {method.toUpperCase()}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-gold/10">
                  <span className="text-cream/70 font-body">Total</span>
                  <span className="text-gold font-display text-2xl font-bold">₹{cartTotal}</span>
                </div>
                <button
                  onClick={placeOrder}
                  disabled={!orderForm.name || !orderForm.phone}
                  className="btn-gold w-full disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Place Order & Send WhatsApp
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Order Placed Toast */}
      <AnimatePresence>
        {orderPlaced && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-24 left-1/2 -translate-x-1/2 z-[70] glass-card px-6 py-4 flex items-center gap-3"
          >
            <Check className="text-green-500" size={24} />
            <span className="text-cream font-body">Order placed! Check WhatsApp to confirm.</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
