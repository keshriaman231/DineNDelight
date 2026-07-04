// import { createClient } from '@supabase/supabase-js'

// const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
// const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// export const supabase = createClient(supabaseUrl, supabaseAnonKey)

import { createClient } from "@supabase/supabase-js";

console.log("ENV =", import.meta.env);

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

console.log("Supabase URL =", supabaseUrl);
console.log("Anon Key Present =", !!supabaseAnonKey);

export const supabase = createClient(supabaseUrl!, supabaseAnonKey!);

export const RESTAURANT = {
  name: 'Dine & Delight',
  tagline: 'A Fine Dining Experience',
  address: '1127-E, Near The Daily Shop Supermarket, Bari Co-operative Colony, Siwandih, Bokaro Steel City, Jharkhand – 827010',
  phone: '+91 81022 94513',
  phoneRaw: '918102294513',
  rating: 4.4,
  reviews: 56,
  priceRange: '₹200–₹400',
  hours: '11 AM – 11 PM',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Dine+and+Delight+Bokaro+Steel+City',
  mapsEmbed: 'https://www.google.com/maps?q=1127-E+Near+The+Daily+Shop+Supermarket+Bari+Co-operative+Colony+Siwandih+Bokaro+Steel+City+Jharkhand+827010&output=embed',
  whatsapp: 'https://wa.me/918102294513',
}

