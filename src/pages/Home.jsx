import About from '../components/About'
import Appointment from '../components/Appointment'
import Contact from '../components/Contact'
import Doctors from '../components/Doctors'
import FAQ from '../components/FAQ'
import Gallery from '../components/Gallery'
import Hero from '../components/Hero'
import Testimonials from '../components/Testimonials'
import Treatments from '../components/Treatments'

function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Treatments />
      <Gallery />
      <Doctors />
      <Testimonials />
      <FAQ />
      <Appointment />
      <Contact />
    </main>
  )
}

export default Home
