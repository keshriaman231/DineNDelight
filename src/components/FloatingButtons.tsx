import { Link } from 'react-router-dom'
import { MessageCircle, Calendar } from 'lucide-react'
import { RESTAURANT } from '../lib/supabase'

export default function FloatingButtons() {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
      <Link
        to="/book-table"
        className="group flex items-center gap-2 bg-gradient-to-r from-gold to-gold-light text-primary px-5 py-3 rounded-full shadow-lg shadow-gold/30 hover:shadow-gold/50 transition-all hover:scale-105"
      >
        <Calendar size={20} />
        <span className="font-body text-sm font-semibold hidden sm:inline">Reserve Table</span>
      </Link>
      <a
        href={RESTAURANT.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center gap-2 bg-[#25D366] text-white px-5 py-3 rounded-full shadow-lg shadow-green-500/30 hover:shadow-green-500/50 transition-all hover:scale-105"
      >
        <MessageCircle size={20} />
        <span className="font-body text-sm font-semibold hidden sm:inline">WhatsApp</span>
      </a>
    </div>
  )
}
