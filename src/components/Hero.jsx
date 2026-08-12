import { ArrowRight } from 'lucide-react'
import Button from './Button'
import Container from './Container'
import { featureHighlights } from '../data/clinicData'

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-6 sm:pt-8">
      <div className="absolute inset-0 -z-10 bg-[#fbf8f4]" />
      <div
        className="absolute inset-x-0 top-0 -z-10 h-[560px] bg-cover bg-center opacity-20"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1600&q=80')",
        }}
      />

      <Container className="py-12 sm:py-16 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
          <div className="max-w-xl">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#641B2C]">Advanced skincare studio</p>
            <h1 className="font-display text-5xl leading-[0.95] text-stone-900 sm:text-6xl lg:text-[5.1rem]">
              Advanced Care. Beautiful Results.
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-8 text-stone-600">
              Experience world-class skincare treatments with personalized care from our experts.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a href="#appointment">
                <Button className="w-full sm:w-auto">Book Appointment</Button>
              </a>
              <a href="#treatments">
                <Button variant="secondary" className="w-full sm:w-auto">
                  Explore Treatments
                </Button>
              </a>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {featureHighlights.map(({ icon: Icon, label }) => (
                <div key={label} className="rounded-[24px] border border-stone-200 bg-white/80 p-4 shadow-[0_10px_25px_rgba(40,32,30,0.03)]">
                  <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#f7eef1] text-[#641B2C]">
                    <Icon size={18} />
                  </div>
                  <p className="text-sm font-medium text-stone-700">{label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-[32px] border border-stone-200 bg-white p-3 shadow-[0_24px_80px_rgba(36,26,30,0.12)]">
              <img
                src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1200&q=80"
                alt="Luxury skincare treatment in a premium studio"
                className="h-[560px] w-full rounded-[24px] object-cover sm:h-[620px]"
              />
            </div>
            <div className="absolute -bottom-5 left-5 rounded-[24px] border border-stone-200 bg-white/90 px-5 py-4 shadow-[0_18px_50px_rgba(36,26,30,0.12)] backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f7eef1] text-[#641B2C]">
                  <ArrowRight size={18} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-stone-500">Glowé promise</p>
                  <p className="text-base font-medium text-stone-800">Tailored clinical results</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default Hero
