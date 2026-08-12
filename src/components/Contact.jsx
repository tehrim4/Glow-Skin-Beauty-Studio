import { Clock3, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { contactDetails, whatsappUrl } from '../data/clinicData'
import Button from './Button'
import Container from './Container'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

function Contact() {
  const details = [
    { icon: MapPin, label: 'Address', value: contactDetails.address },
    { icon: Phone, label: 'Phone', value: contactDetails.phone },
    { icon: Mail, label: 'Email', value: contactDetails.email },
    { icon: Clock3, label: 'Opening hours', value: contactDetails.hours },
  ]

  return (
    <section id="contact" className="py-24 sm:py-28">
      <Container>
        <div className="mb-12">
          <SectionHeading
            eyebrow="Get in touch"
            title="We'd Love to Hear From You"
            intro="Visit Glowé for a personalized consultation or send us a message about your skin goals."
            align="center"
            className="mx-auto"
          />
        </div>

        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div className="rounded-[30px] border border-stone-200 bg-[#f5efe9] p-6 sm:p-8">
              <h3 className="font-display text-3xl text-stone-900">Visit our studio</h3>

              <div className="mt-8 space-y-6">
                {details.map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex gap-4">
                    <div className="mt-1 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#641B2C]">
                      <Icon size={18} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-stone-500">{label}</p>
                      <p className="mt-2 whitespace-pre-line text-base leading-7 text-stone-700">{value}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={whatsappUrl} target="_blank" rel="noreferrer" className="w-full sm:w-auto">
                  <Button variant="primary" className="w-full sm:w-auto">
                    <MessageCircle size={18} />
                    WhatsApp CTA
                  </Button>
                </a>
                <a href="tel:+919876543210" className="w-full sm:w-auto">
                  <Button variant="secondary" className="w-full sm:w-auto">
                    <Phone size={18} />
                    Call Now
                  </Button>
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="overflow-hidden rounded-[30px] border border-stone-200 bg-white shadow-[0_18px_45px_rgba(36,26,30,0.04)]">
              <iframe
                title="Glowé location map"
                src="https://www.google.com/maps?q=Bandra%20West%20Mumbai&z=13&output=embed"
                className="h-[450px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

export default Contact
