import { motion } from 'framer-motion'
import type { BusinessSettings } from '@/types'

export default function InstagramCta({ settings }: { settings: BusinessSettings }) {
  return (
    <section className="py-24 bg-void-charcoal border-y border-void-line">
      <div className="container-void text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="eyebrow mb-4"
        >
          Follow the Void
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="font-display text-3xl sm:text-4xl text-void-white mb-8"
        >
          {settings.instagram_handle}
        </motion.h2>
        <motion.a
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          href={settings.instagram_url}
          target="_blank"
          rel="noreferrer"
          className="btn-gold"
        >
          Follow Us on Instagram
        </motion.a>
      </div>
    </section>
  )
}
