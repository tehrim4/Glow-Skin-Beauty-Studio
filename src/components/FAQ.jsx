import { useState } from 'react'
import { Minus, Plus } from 'lucide-react'
import Container from './Container'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { faqs } from '../data/clinicData'

function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faqs" className="bg-[#f5efe9] py-24 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="FAQ"
          title="Questions, Answered."
          intro="A clear overview of what to expect before, during, and after your skincare experience."
          align="center"
          className="mx-auto"
        />

        <div className="mx-auto mt-12 max-w-3xl space-y-4">
          {faqs.map((item, index) => {
            const isOpen = index === openIndex

            return (
              <Reveal key={item.question}>
                <div className="overflow-hidden rounded-[24px] border border-stone-200 bg-white">
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${index}`}
                  >
                    <span className="text-base font-medium text-stone-900 sm:text-lg">{item.question}</span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f7eef1] text-[#641B2C]">
                      {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                    </span>
                  </button>

                  <div
                    id={`faq-panel-${index}`}
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 text-base leading-7 text-stone-600 sm:px-6">{item.answer}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

export default FAQ
