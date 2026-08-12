import { ArrowRight } from 'lucide-react'
import Button from './Button'
import Container from './Container'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { galleryItems } from '../data/clinicData'

function Gallery() {
  return (
    <section id="gallery" className="py-24 sm:py-28">
      <Container>
        <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Before & after"
            title="Real Results. Real Confidence."
            intro="Sample transformation imagery used to present visual treatment outcomes in a polished, editorial style."
          />
          <Button variant="secondary" className="w-full sm:w-auto">
            View More Transformations
          </Button>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {galleryItems.map(({ treatment, before, after, beforeLabel, afterLabel }) => (
            <Reveal key={treatment} className="h-full">
              <article className="group overflow-hidden rounded-[28px] border border-stone-200 bg-white shadow-[0_20px_45px_rgba(36,26,30,0.04)]">
                <div className="grid grid-cols-2 gap-2 p-3">
                  <div className="overflow-hidden rounded-[18px]">
                    <img
                      src={before}
                      alt={`${treatment} before sample`}
                      className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <span className="inline-flex rounded-b-xl bg-[#f5efe9] px-3 py-2 text-xs font-medium uppercase tracking-[0.18em] text-stone-600">
                      {beforeLabel}
                    </span>
                  </div>
                  <div className="overflow-hidden rounded-[18px]">
                    <img
                      src={after}
                      alt={`${treatment} after sample`}
                      className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <span className="inline-flex rounded-b-xl bg-[#641B2C] px-3 py-2 text-xs font-medium uppercase tracking-[0.18em] text-white">
                      {afterLabel}
                    </span>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-3">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-display text-2xl text-stone-900">{treatment}</h3>
                    <ArrowRight size={18} className="text-[#641B2C]" />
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

export default Gallery
