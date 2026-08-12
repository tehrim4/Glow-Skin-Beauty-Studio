import { Star } from 'lucide-react'
import Container from './Container'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { starArray, testimonials } from '../data/clinicData'

function Testimonials() {
  return (
    <section id="testimonials" className="py-24 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Client stories"
          title="What Our Clients Say"
          intro="A calm, elevated care journey paired with real attention to skin goals and comfort."
          align="center"
          className="mx-auto"
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {testimonials.map(({ name, image, review }) => (
            <Reveal key={name} className="h-full">
              <article className="flex h-full flex-col rounded-[28px] border border-stone-200 bg-white p-6 shadow-[0_20px_45px_rgba(36,26,30,0.04)]">
                <div className="mb-5 flex gap-1 text-[#d7a32d]">
                  {starArray.map((star) => (
                    <Star key={star} size={18} fill="currentColor" />
                  ))}
                </div>

                <p className="flex-1 text-base leading-8 text-stone-600">“{review}”</p>

                <div className="mt-8 flex items-center gap-4 border-t border-stone-200 pt-5">
                  <img src={image} alt={name} className="h-14 w-14 rounded-full object-cover" />
                  <div>
                    <p className="font-semibold text-stone-900">{name}</p>
                    <p className="text-sm text-stone-500">Verified Client</p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default Testimonials
