import { useState } from 'react'
import Container from './Container'
import Reveal from './Reveal'
import Button from './Button'
import SectionHeading from './SectionHeading'
import { treatmentOptions } from '../data/clinicData'

const initialForm = {
  fullName: '',
  phone: '',
  email: '',
  treatment: '',
  date: '',
  time: '',
  message: '',
}

const initialErrors = {}

function Appointment() {
  const [formData, setFormData] = useState(initialForm)
  const [errors, setErrors] = useState(initialErrors)
  const [submitted, setSubmitted] = useState(false)

  const validateField = (name, value) => {
    switch (name) {
      case 'fullName':
        return value.trim() ? '' : 'Full name is required.'
      case 'phone':
        return /^\+?[0-9\s()-]{7,20}$/.test(value.trim()) ? '' : 'Please enter a valid phone number.'
      case 'email':
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ? '' : 'Please enter a valid email address.'
      case 'treatment':
        return value ? '' : 'Please select a treatment.'
      case 'date':
        return value ? '' : 'Please choose your preferred date.'
      case 'time':
        return value ? '' : 'Please choose your preferred time.'
      default:
        return ''
    }
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    const nextForm = { ...formData, [name]: value }
    setFormData(nextForm)

    if (errors[name]) {
      setErrors({ ...errors, [name]: validateField(name, value) })
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const nextErrors = {}

    Object.entries(formData).forEach(([key, value]) => {
      if (key === 'message') return
      const error = validateField(key, value)
      if (error) nextErrors[key] = error
    })

    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setSubmitted(false)
      return
    }

    setSubmitted(true)
    setFormData(initialForm)
    setErrors(initialErrors)
  }

  return (
    <section id="appointment" className="bg-[#fbf8f4] py-24 sm:py-28">
      <Container>
        <Reveal>
          <div className="mx-auto max-w-5xl rounded-[32px] border border-stone-200 bg-white p-6 shadow-[0_30px_80px_rgba(36,26,30,0.08)] sm:p-10 lg:p-12">
            <div className="mb-10 text-center">
              <SectionHeading
                eyebrow="Appointment"
                title="Book Your Session"
                intro="Share your preferred treatment and schedule, and our team will confirm availability shortly."
                align="center"
              />
            </div>

            <form onSubmit={handleSubmit} noValidate className="grid gap-5 md:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="fullName" className="text-sm font-medium text-stone-700">Full Name</label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  value={formData.fullName}
                  onChange={handleChange}
                  className="w-full rounded-2xl border border-stone-200 bg-[#fbf8f4] px-4 py-3 text-stone-800 outline-none transition focus:border-[#641B2C]"
                  placeholder="Enter your full name"
                />
                {errors.fullName && <p className="text-sm text-red-600">{errors.fullName}</p>}
              </div>

              <div className="space-y-2">
                <label htmlFor="phone" className="text-sm font-medium text-stone-700">Phone Number</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full rounded-2xl border border-stone-200 bg-[#fbf8f4] px-4 py-3 text-stone-800 outline-none transition focus:border-[#641B2C]"
                  placeholder="+91 98765 43210"
                />
                {errors.phone && <p className="text-sm text-red-600">{errors.phone}</p>}
              </div>

              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-stone-700">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full rounded-2xl border border-stone-200 bg-[#fbf8f4] px-4 py-3 text-stone-800 outline-none transition focus:border-[#641B2C]"
                  placeholder="name@example.com"
                />
                {errors.email && <p className="text-sm text-red-600">{errors.email}</p>}
              </div>

              <div className="space-y-2">
                <label htmlFor="treatment" className="text-sm font-medium text-stone-700">Select Treatment</label>
                <select
                  id="treatment"
                  name="treatment"
                  value={formData.treatment}
                  onChange={handleChange}
                  className="w-full rounded-2xl border border-stone-200 bg-[#fbf8f4] px-4 py-3 text-stone-800 outline-none transition focus:border-[#641B2C]"
                >
                  <option value="">Select a treatment</option>
                  {treatmentOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                {errors.treatment && <p className="text-sm text-red-600">{errors.treatment}</p>}
              </div>

              <div className="space-y-2">
                <label htmlFor="date" className="text-sm font-medium text-stone-700">Preferred Date</label>
                <input
                  id="date"
                  name="date"
                  type="date"
                  value={formData.date}
                  onChange={handleChange}
                  className="w-full rounded-2xl border border-stone-200 bg-[#fbf8f4] px-4 py-3 text-stone-800 outline-none transition focus:border-[#641B2C]"
                />
                {errors.date && <p className="text-sm text-red-600">{errors.date}</p>}
              </div>

              <div className="space-y-2">
                <label htmlFor="time" className="text-sm font-medium text-stone-700">Preferred Time</label>
                <input
                  id="time"
                  name="time"
                  type="time"
                  value={formData.time}
                  onChange={handleChange}
                  className="w-full rounded-2xl border border-stone-200 bg-[#fbf8f4] px-4 py-3 text-stone-800 outline-none transition focus:border-[#641B2C]"
                />
                {errors.time && <p className="text-sm text-red-600">{errors.time}</p>}
              </div>

              <div className="space-y-2 md:col-span-2">
                <label htmlFor="message" className="text-sm font-medium text-stone-700">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="4"
                  className="w-full rounded-2xl border border-stone-200 bg-[#fbf8f4] px-4 py-3 text-stone-800 outline-none transition focus:border-[#641B2C]"
                  placeholder="Tell us about your goals or any details you'd like us to know."
                />
              </div>

              <div className="md:col-span-2">
                <Button type="submit" className="w-full sm:w-auto">Book Appointment</Button>
              </div>

              {submitted && (
                <div className="md:col-span-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                  Thank you. Your appointment request has been received. Our team will contact you shortly.
                </div>
              )}
            </form>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

export default Appointment
