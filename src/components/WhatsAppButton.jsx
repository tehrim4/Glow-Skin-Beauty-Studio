import { MessageCircleMore } from 'lucide-react'
import { whatsappUrl } from '../data/clinicData'

function WhatsAppButton() {
  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noreferrer"
      aria-label="Contact Glowé on WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_16px_34px_rgba(37,211,102,0.28)] transition-transform duration-200 hover:-translate-y-1 hover:shadow-[0_18px_38px_rgba(37,211,102,0.32)] sm:bottom-8 sm:right-8"
    >
      <MessageCircleMore size={24} />
    </a>
  )
}

export default WhatsAppButton
