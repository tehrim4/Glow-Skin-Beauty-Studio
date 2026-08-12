import { ArrowUpRight, BadgeCheck, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import Container from './Container'
import { clinicName, quickLinks, treatmentList } from '../data/clinicData'

const socialLinks = [
  { label: 'Instagram', icon: Sparkles, href: '#' },
  { label: 'Facebook', icon: BadgeCheck, href: '#' },
  { label: 'LinkedIn', icon: ArrowUpRight, href: '#' },
]

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-[#1f181a] text-stone-200">
      <Container className="py-16">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_0.8fr_0.8fr_1.1fr]">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#641B2C] text-sm font-semibold text-white">G</div>
              <div>
                <div className="font-display text-2xl text-white">Glowé</div>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-base leading-7 text-stone-300">
              Advanced skincare, thoughtful aesthetics and personalized care designed around beautiful,
              confident results.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {socialLinks.map(({ label, icon: Icon, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-stone-600 text-stone-200 transition hover:border-[#d5a997] hover:text-[#f6d5c2]"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-stone-400">Quick Links</h3>
            <ul className="mt-5 space-y-3 text-sm text-stone-300">
              {quickLinks.map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase().replace(/\s+/g, '')}`} className="transition hover:text-white">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-stone-400">Treatments</h3>
            <ul className="mt-5 space-y-3 text-sm text-stone-300">
              {treatmentList.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-stone-400">Contact</h3>
            <ul className="mt-5 space-y-3 text-sm text-stone-300">
              <li>123 Rose Avenue, Bandra West, Mumbai, Maharashtra 400050</li>
              <li>+91 xxxxxxxxxx</li>
              <li>hello@glowestudio.com</li>
              <li>Monday – Saturday<br />10:00 AM – 8:00 PM<br /><br />Sunday<br />By Appointment</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-stone-700 pt-6 text-sm text-stone-400 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-4">
            <Link to="/privacy-policy" className="transition hover:text-white">Privacy Policy</Link>
            <Link to="/terms" className="transition hover:text-white">Terms & Conditions</Link>
          </div>
          <p>© {currentYear} {clinicName}. All rights reserved.</p>
        </div>
      </Container>
    </footer>
  )
}

export default Footer
