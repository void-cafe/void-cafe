import { motion } from 'framer-motion'
import type { BusinessSettings } from '@/types'

export default function Contact({ settings }: { settings: BusinessSettings }) {
  const phoneDigits = settings.phone.replace(/\D/g, '')
  const telHref = `tel:+966${phoneDigits.replace(/^0/, '')}`

  return (
    <section id="contact" className="py-28 sm:py-36 bg-void-black">
      <div className="container-void grid lg:grid-cols-2 gap-16 items-start">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
        >
          <p className="eyebrow mb-6">Contact</p>
          <h2 className="section-heading mb-10">Find your way to VOID.</h2>

          <dl className="space-y-6 text-void-white">
            <div>
              <dt className="text-xs tracking-widest2 uppercase text-void-gray mb-1">Location</dt>
              <dd className="text-lg">{settings.address_label}</dd>
            </div>
            <div>
              <dt className="text-xs tracking-widest2 uppercase text-void-gray mb-1">Phone</dt>
              <dd className="text-lg">{settings.phone}</dd>
            </div>
            <div>
              <dt className="text-xs tracking-widest2 uppercase text-void-gray mb-1">Instagram</dt>
              <dd className="text-lg">{settings.instagram_handle}</dd>
            </div>
            <div>
              <dt className="text-xs tracking-widest2 uppercase text-void-gray mb-1">Hours</dt>
              <dd className="text-lg text-void-gold">{settings.opening_hours}</dd>
            </div>
          </dl>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="grid grid-cols-2 gap-3"
        >
          <a href={telHref} className="btn-outline">Call Us</a>
          <a href={`https://wa.me/${settings.whatsapp}`} target="_blank" rel="noreferrer" className="btn-outline">
            WhatsApp
          </a>
          <a href={settings.instagram_url} target="_blank" rel="noreferrer" className="btn-outline">
            Instagram
          </a>
          {settings.google_maps_url ? (
            <a href={settings.google_maps_url} target="_blank" rel="noreferrer" className="btn-gold">
              Get Directions
            </a>
          ) : (
            <span className="btn-outline opacity-40 cursor-not-allowed" title="Set the Google Maps link from /admin/settings">
              Get Directions
            </span>
          )}
        </motion.div>
      </div>
    </section>
  )
}
