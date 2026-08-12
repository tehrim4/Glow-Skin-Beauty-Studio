import Reveal from './Reveal'
import Container from './Container'
import SectionHeading from './SectionHeading'
import { trustDetails } from '../data/clinicData'

function About() {
  return (
    <section id="about" className="py-24 sm:py-28">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <Reveal className="relative">
            <div className="overflow-hidden rounded-[32px] border border-stone-200 bg-white p-3 shadow-[0_30px_80px_rgba(36,26,30,0.08)]">
              <img
                src="https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1200&q=80"
                alt="Premium skincare clinic consultation room"
                className="h-[500px] w-full rounded-[24px] object-cover"
              />
            </div>
          </Reveal>

          <Reveal>
            <SectionHeading
              eyebrow="About Glowé"
              title="Where Science Meets Beauty"
              intro="Glowé combines advanced skincare science, clinical expertise, and carefully curated treatment plans to help you look naturally radiant. Every recommendation is guided by your concerns, your skin history, and the results you want to achieve."
            />

            <div className="mt-8 space-y-5 text-base leading-7 text-stone-600">
              <p>
                We blend evidence-based technology with a thoughtful, luxury-level client experience so each
                treatment feels as refined as it is effective.
              </p>
              <p>
                From skin rejuvenation and corrective care to brightening and anti-aging programs, our
                specialists design treatment journeys that feel personal, minimal, and beautifully tailored.
              </p>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {trustDetails.map((item) => (
                <div key={item.label} className="rounded-[24px] border border-stone-200 bg-[#fdfaf7] p-5 text-center">
                  <div className="font-display text-4xl text-[#641B2C]">{item.value}</div>
                  <p className="mt-2 text-sm leading-5 text-stone-600">{item.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

export default About
