import { lazy, Suspense } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import FloatingButtons from './components/FloatingButtons'
import CursorGlow from './components/CursorGlow'
import Loader from './components/Loader'

const Home = lazy(() => import('./pages/Home'))
const About = lazy(() => import('./pages/About'))
const MenuPage = lazy(() => import('./pages/MenuPage'))
const Banquet = lazy(() => import('./pages/Banquet'))
const Contact = lazy(() => import('./pages/Contact'))
const BookTable = lazy(() => import('./pages/BookTable'))
const Profile = lazy(() => import('./pages/Profile'))
const Admin = lazy(() => import('./pages/Admin'))

function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-primary">
      <div className="font-display text-2xl gold-text animate-pulse">Loading...</div>
    </div>
  )
}

export default function App() {
  const location = useLocation()

  return (
    <>
      <Loader />
      <CursorGlow />
      <Navbar />
      <AnimatePresence mode="wait">
        <Suspense key={location.pathname} fallback={<PageLoader />}>
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/banquet" element={<Banquet />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/book-table" element={<BookTable />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </Suspense>
      </AnimatePresence>
      <Footer />
      <FloatingButtons />
    </>
  )
}
