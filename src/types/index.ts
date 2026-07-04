export interface MenuItem {
  id: string
  name: string
  category: string
  price_full: number
  price_half: number | null
  description: string | null
  image_url: string | null
  is_veg: boolean
  is_popular: boolean
  is_active: boolean
  sort_order: number
}

export interface TableBooking {
  id: string
  name: string
  phone: string
  guests: number
  booking_date: string
  booking_time: string
  special_request: string | null
  status: string
  user_id: string | null
  created_at: string
}

export interface BanquetBooking {
  id: string
  name: string
  phone: string
  event_type: string
  guests: number
  event_date: string
  budget: string | null
  requirements: string | null
  status: string
  user_id: string | null
  created_at: string
}

export interface Order {
  id: string
  user_id: string | null
  customer_name: string
  customer_phone: string
  customer_address: string | null
  items: OrderItem[]
  total: number
  payment_method: string
  status: string
  notes: string | null
  created_at: string
}

export interface OrderItem {
  id: string
  name: string
  price: number
  quantity: number
}

export interface Testimonial {
  id: string
  name: string
  rating: number
  review: string
  is_active: boolean
}

export interface GalleryItem {
  id: string
  image_url: string
  category: string
  caption: string | null
}

export interface CartItem {
  item: MenuItem
  quantity: number
  portion: 'full' | 'half'
}
