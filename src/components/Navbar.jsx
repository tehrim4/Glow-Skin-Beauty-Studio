import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, MessageCircle, X } from 'lucide-react'
import Button from './Button'
import { brandName, navLinks, whatsappUrl } from '../data/clinicData'

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isMenuOpen])

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <header className={`sticky top-0 z-40 transition-all duration-300 ${isScrolled ? 'bg-[#fbf8f4]/80 shadow-[0_8px_30px_rgba(25,17,16,0.08)] backdrop-blur-md' : 'bg-transparent'}`}>
      <div className="mx-auto flex max-w-[1200px] items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3" aria-label="Glowé home">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#641B2C] text-sm font-semibold text-white">G</div>
          <div className="leading-tight">
            <div className="font-display text-[1.5rem] leading-none text-stone-900">{brandName}</div>
            <div className="text-[0.62rem] uppercase tracking-[0.22em] text-stone-500">Skin & Beauty Studio</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          {navLinks.map((link) => (
            <a key={link.label} href={link.href} className="text-sm font-medium text-stone-700 transition hover:text-[#641B2C]">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Chat on WhatsApp"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-stone-200 bg-white/80 text-stone-700 transition hover:text-[#641B2C]"
          >
            <MessageCircle size={18} />
          </a>
          <a href="#appointment">
            <Button className="px-5 py-3">Book Appointment</Button>
          </a>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-stone-200 bg-white/80 text-stone-700 lg:hidden"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <div
        className={`fixed inset-0 z-30 bg-[#fbf8f4]/95 backdrop-blur-sm transition-all duration-300 lg:hidden ${
          isMenuOpen ? 'opacity-100 visible' : 'pointer-events-none invisible opacity-0'
        }`}
      >
        <div className="flex h-full flex-col justify-between px-6 py-8">
          <div className="space-y-5 pt-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="block text-lg font-medium text-stone-800 transition hover:text-[#641B2C]"
                onClick={closeMenu}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="space-y-4 border-t border-stone-200 pt-6">
            <a href="#appointment" onClick={closeMenu}>
              <Button className="w-full py-3">Book Appointment</Button>
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-full items-center justify-center rounded-full border border-stone-200 bg-white px-4 py-3 text-sm font-medium text-stone-700"
              onClick={closeMenu}
            >
              WhatsApp Chat
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Navbar
