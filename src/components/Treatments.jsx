import { ArrowRight } from 'lucide-react'
import Button from './Button'
import Container from './Container'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { treatments } from '../data/clinicData'

function Treatments() {
  return (
    <section id="treatments" className="bg-[#f5efe9] py-24 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Our treatments"
          title="Premium Treatments for Radiant You"
          intro="Thoughtful skincare and aesthetic therapies designed to restore balance, improve texture, and reveal a luminous finish."
          align="center"
          className="mx-auto"
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {treatments.map(({ title, icon: Icon, description, accent }) => (
            <Reveal key={title} className="h-full">
              <article className="group h-full rounded-[28px] border border-stone-200 bg-white p-6 shadow-[0_18px_45px_rgba(36,26,30,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_58px_rgba(36,26,30,0.08)]">
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f7eef1] text-[#641B2C]">
                    <Icon size={22} />
                  </div>
                  <span className="text-xs font-medium uppercase tracking-[0.18em] text-stone-500">{accent}</span>
                </div>

                <h3 className="font-display text-2xl text-stone-900">{title}</h3>
                <p className="mt-4 text-base leading-7 text-stone-600">{description}</p>

                <button type="button" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#641B2C] transition hover:text-[#7f243a]">
                  Learn More
                  <ArrowRight size={16} />
                </button>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default Treatments
