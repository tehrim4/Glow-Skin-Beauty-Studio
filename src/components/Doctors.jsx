import { ArrowUpRight, Sparkles } from 'lucide-react'
import Container from './Container'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { doctors } from '../data/clinicData'

function Doctors() {
  return (
    <section id="doctors" className="bg-[#f5efe9] py-24 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Our specialists"
          title="Meet Our Specialists"
          intro="A team of dermatology and aesthetics experts committed to thoughtful, evidence-led care and naturally refined outcomes."
          align="center"
          className="mx-auto"
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {doctors.map(({ name, title, experience, image, instagram, linkedin }) => (
            <Reveal key={name} className="h-full">
              <article className="group h-full overflow-hidden rounded-[28px] border border-stone-200 bg-white shadow-[0_16px_42px_rgba(36,26,30,0.04)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_54px_rgba(36,26,30,0.08)]">
                <div className="overflow-hidden">
                  <img
                    src={image}
                    alt={`${name}, ${title}`}
                    className="h-[420px] w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="space-y-4 p-6">
                  <div>
                    <h3 className="font-display text-2xl text-stone-900">{name}</h3>
                    <p className="mt-2 text-sm font-medium uppercase tracking-[0.14em] text-[#641B2C]">{title}</p>
                  </div>

                  <div className="flex items-center justify-between border-t border-stone-200 pt-4">
                    <p className="text-sm text-stone-600">{experience}</p>
                    <div className="flex items-center gap-2">
                      <a href={instagram} aria-label={`Instagram profile for ${name}`} className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-stone-200 text-stone-700 transition hover:border-[#641B2C] hover:text-[#641B2C]">
                        <Sparkles size={16} />
                      </a>
                      <a href={linkedin} aria-label={`LinkedIn profile for ${name}`} className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-stone-200 text-stone-700 transition hover:border-[#641B2C] hover:text-[#641B2C]">
                        <ArrowUpRight size={16} />
                      </a>
                    </div>
                  </div>

                  <a href="#contact" className="inline-flex text-sm font-semibold text-[#641B2C] transition hover:text-[#7f243a]">
                    View Profile
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default Doctors
