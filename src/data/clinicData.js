import {
  Droplets,
  Sparkles,
  ShieldCheck,
  Clock3,
  Scissors,
  SunMedium,
  Star,
  UserRound,
  Sparkle,
  Stethoscope,
  HeartHandshake,
  ArrowRight,
  Check,
  CalendarRange,
  MessageCircle,
  MapPin,
  Phone,
  Mail,
  BadgeCheck,
  Activity,
  Wand2,
  Zap,
} from 'lucide-react'

export const treatments = [
  {
    title: 'HydraFacial',
    icon: Droplets,
    description:
      'Deeply cleanse, exfoliate and hydrate the skin for a refreshed luminous finish.',
    accent: 'Hydration boosts',
  },
  {
    title: 'Laser Skin Rejuvenation',
    icon: Sparkles,
    description:
      'Advanced technology designed to improve texture, tone and the appearance of pigmentation.',
    accent: 'Texture renewal',
  },
  {
    title: 'Acne Treatment',
    icon: ShieldCheck,
    description:
      'Personalized programs targeting breakouts, congestion and post-acne concerns.',
    accent: 'Clearer skin',
  },
  {
    title: 'Anti-Aging Solutions',
    icon: Clock3,
    description:
      'Treatment plans designed to support firmer-looking, smoother and youthful-looking skin.',
    accent: 'Firming care',
  },
  {
    title: 'Chemical Peels',
    icon: Scissors,
    description:
      'Professionally selected peels to renew the surface of the skin and improve radiance.',
    accent: 'Radiance lift',
  },
  {
    title: 'Skin Brightening',
    icon: SunMedium,
    description:
      'Treatments designed to target uneven tone and dullness.',
    accent: 'Even glow',
  },
]

export const galleryItems = [
  {
    treatment: 'HydraFacial',
    before: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=80',
    after: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=900&q=80',
    beforeLabel: 'Before',
    afterLabel: 'After',
  },
  {
    treatment: 'Skin Rejuvenation',
    before: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80',
    after: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=900&q=80',
    beforeLabel: 'Before',
    afterLabel: 'After',
  },
  {
    treatment: 'Radiance Peel',
    before: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80',
    after: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=900&q=80',
    beforeLabel: 'Before',
    afterLabel: 'After',
  },
]

export const doctors = [
  {
    name: 'Dr. Aanya Mehta',
    title: 'Consultant Dermatologist',
    experience: '12+ Years',
    image:
      'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=900&q=80',
    instagram: '#',
    linkedin: '#',
  },
  {
    name: 'Dr. Rhea Kapoor',
    title: 'Aesthetic Medicine Specialist',
    experience: '9+ Years',
    image:
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=900&q=80',
    instagram: '#',
    linkedin: '#',
  },
  {
    name: 'Dr. Maya Shah',
    title: 'Cosmetic Dermatology',
    experience: '10+ Years',
    image:
      'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=900&q=80',
    instagram: '#',
    linkedin: '#',
  },
]

export const testimonials = [
  {
    name: 'Ananya S.',
    image:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80',
    review:
      'The team at Glowé made the entire experience feel thoughtful and premium. My skin felt calmer, brighter, and the treatment plan was personalized from day one.',
  },
  {
    name: 'Priya M.',
    image:
      'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=600&q=80',
    review:
      'I appreciated the clinical expertise and the warm, welcoming care. The consultation was detailed and the final results felt natural, refined and perfectly suited to my skin.',
  },
  {
    name: 'Meera K.',
    image:
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80',
    review:
      'From the ambiance to the treatment recommendations, everything felt elevated and professional. It is rare to find a clinic that balances advanced care with genuine warmth.',
  },
]

export const faqs = [
  {
    question: 'Are the treatments safe for all skin types?',
    answer:
      'Each treatment plan begins with a comprehensive consultation to assess your skin type, concerns, and goals. We tailor every recommendation to your skin and medical history to support safe, effective care.',
  },
  {
    question: 'How many sessions are required?',
    answer:
      'The number of sessions depends on your skin goals, treatment type, and how your skin responds. Some treatments are designed as a short course while others are part of an ongoing improvement plan.',
  },
  {
    question: 'Is there any downtime after treatments?',
    answer:
      'Downtime varies by treatment. Some therapies are gentle and require little to no recovery, while deeper resurfacing or corrective treatments may involve temporary redness or sensitivity during healing.',
  },
  {
    question: 'Do you provide personalized consultations?',
    answer:
      'Yes. Every client begins with a consultation where our specialists review your concerns, evaluate your skin, and design a treatment plan that fits your needs, lifestyle, and goals.',
  },
  {
    question: 'How should I prepare for my appointment?',
    answer:
      'We recommend avoiding harsh exfoliants or active skincare products for a few days before treatment, and arriving with a clean face unless advised otherwise. We will share any treatment-specific guidance before your visit.',
  },
]

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Treatments', href: '#treatments' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Doctors', href: '#doctors' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'FAQs', href: '#faqs' },
  { label: 'Contact', href: '#contact' },
]

export const featureHighlights = [
  { icon: UserRound, label: 'Expert Doctors' },
  { icon: Activity, label: 'Advanced Technology' },
  { icon: HeartHandshake, label: 'Personalized Care' },
]

export const quickLinks = [
  'About',
  'Treatments',
  'Gallery',
  'Doctors',
  'Testimonials',
  'FAQs',
]

export const treatmentList = [
  'HydraFacial',
  'Laser Rejuvenation',
  'Acne Treatment',
  'Anti-Aging',
  'Chemical Peels',
  'Skin Brightening',
]

export const trustDetails = [
  { value: '10+', label: 'Years Experience' },
  { value: '5000+', label: 'Happy Clients' },
  { value: '25+', label: 'Advanced Treatments' },
]

export const infoIcons = [
  { icon: MapPin, label: 'Address' },
  { icon: Phone, label: 'Phone' },
  { icon: Mail, label: 'Email' },
  { icon: Clock3, label: 'Opening hours' },
]

export const footerSocials = [
  { icon: Sparkle, label: 'Instagram' },
  { icon: BadgeCheck, label: 'Facebook' },
  { icon: ArrowRight, label: 'LinkedIn' },
]

export const treatmentOptions = [
  'HydraFacial',
  'Laser Skin Rejuvenation',
  'Acne Treatment',
  'Anti-Aging Solutions',
  'Chemical Peels',
  'Skin Brightening',
]

export const privacySections = [
  {
    title: 'Information collected',
    text:
      'We may collect contact details, appointment preferences, treatment interests, and relevant health notes needed to provide a personalized skincare consultation or appointment enquiry.',
  },
  {
    title: 'How information is used',
    text:
      'Your information helps us respond to enquiries, schedule consultations, tailor treatment recommendations, and maintain a professional client experience. We do not sell or rent personal information to third parties.',
  },
  {
    title: 'Appointment enquiry information',
    text:
      'When you submit an appointment request, we may collect your name, phone number, email address, treatment interest, preferred date, time, and any message you share so our team can contact you appropriately.',
  },
  {
    title: 'Contact information',
    text:
      'For questions regarding privacy, contact us at hello@glowestudio.com or call +91 98765 43210. We will respond to reasonable requests to review, update, or correct personal information where applicable.',
  },
  {
    title: 'General privacy statement',
    text:
      'Glowé Skin & Beauty Studio protects client data with secure practices and use it only for the purpose of delivering a personalized, professional service. Replace with real clinic information before production.',
  },
]

export const termsSections = [
  {
    title: 'Appointment requests',
    text:
      'Appointment requests submitted through the website are considered enquiries and are not guaranteed until confirmed by our team. We reserve the right to reschedule or decline unsuitable requests based on availability or treatment requirements.',
  },
  {
    title: 'Treatment information disclaimer',
    text:
      'Treatment information on this website is for informational purposes only and does not replace a clinical assessment. Results vary based on skin condition, medical history, and personal care routines.',
  },
  {
    title: 'Website content',
    text:
      'All content, copy, imagery, and design are intended for promotional and informational use. The website is a portfolio-ready front-end experience and should be updated with final clinic-specific content before launch.',
  },
  {
    title: 'General terms',
    text:
      'By using this website, you agree to the general terms of browsing, enquiry submission, and service communication. These terms may be revised periodically and should be reviewed from time to time.',
  },
]

export const starArray = Array.from({ length: 5 }, (_, index) => index)

export const contactDetails = {
  address: '123 Rose Avenue,\nBandra West,\nMumbai, Maharashtra 400050',
  phone: '+91 xxxxx xxxxx',
  email: 'hello@glowestudio.com',
  hours: 'Monday – Saturday\n10:00 AM – 8:00 PM\n\nSunday\nBy Appointment',
}

export const mapUrl =
  'https://www.google.com/maps?q=Bandra%20West%20Mumbai&z=13&output=embed'

export const whatsappUrl = 'https://wa.me/xxxxxxxxxxx'

export const brandName = 'Glowé'
export const clinicName = 'Glowé Skin & Beauty Studio'
