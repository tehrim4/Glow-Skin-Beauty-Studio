import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { privacySections } from '../data/clinicData'
import Container from '../components/Container'

function Privacy() {
  return (
    <Container className="py-24">
      <div className="mx-auto max-w-4xl rounded-[32px] border border-stone-200 bg-white/80 p-6 shadow-[0_18px_50px_rgba(40,32,30,0.06)] sm:p-10">
        <Link
          to="/"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-[#641B2C] transition hover:text-[#7f243a]"
        >
          <ArrowLeft size={16} />
          Back to Glowé
        </Link>

        <div className="space-y-6">
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#641B2C]">Privacy Policy</p>
            <h1 className="font-display text-4xl text-stone-900 sm:text-5xl">Privacy Policy</h1>
          </div>

          <p className="text-base leading-7 text-stone-600">
            Glowé Skin & Beauty Studio is committed to protecting the privacy and confidentiality of our
            clients. This policy describes how we collect, use, and protect information shared with us,
            including appointment enquiries and treatment consultations.
          </p>

          <div className="space-y-8 pt-4">
            {privacySections.map((section) => (
              <section key={section.title} className="space-y-3">
                <h2 className="font-display text-2xl text-stone-900">{section.title}</h2>
                <p className="text-base leading-7 text-stone-600">{section.text}</p>
              </section>
            ))}
          </div>
        </div>
      </div>
    </Container>
  )
}

export default Privacy
