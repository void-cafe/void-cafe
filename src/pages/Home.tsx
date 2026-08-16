import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import WhatsAppFloating from '@/components/WhatsAppFloating'
import Hero from '@/sections/Hero'
import Experience from '@/sections/Experience'
import Menu from '@/sections/Menu'
import FeaturedFood from '@/sections/FeaturedFood'
import Coffee from '@/sections/Coffee'
import About from '@/sections/About'
import Gallery from '@/sections/Gallery'
import Offers from '@/sections/Offers'
import InstagramCta from '@/sections/InstagramCta'
import Reservation from '@/sections/Reservation'
import Contact from '@/sections/Contact'
import { useBusinessSettings, useWebsiteContent } from '@/hooks/useContent'

export default function Home() {
  const settings = useBusinessSettings()
  const content = useWebsiteContent()

  return (
    <div className="min-h-screen bg-void-black">
      <Navbar />
      <Hero
        line1={content.hero_headline_line1}
        line2={content.hero_headline_line2}
        description={content.hero_description}
      />
      <Experience text={content.experience_text} />
      <Menu />
      <FeaturedFood />
      <Coffee />
      <About text={content.about_text} />
      <Gallery />
      <Offers />
      <InstagramCta settings={settings} />
      <Reservation />
      <Contact settings={settings} />
      <Footer settings={settings} />
      <WhatsAppFloating whatsapp={settings.whatsapp} />
    </div>
  )
}
