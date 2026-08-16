import { motion } from 'framer-motion'

export default function Coffee() {
  return (
    <section className="py-28 sm:py-36 bg-void-charcoal overflow-hidden">
      <div className="container-void grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="eyebrow mb-6">The Ritual</p>
          <h2 className="section-heading mb-6">
            Coffee,
            <br />
            <span className="text-void-gold">Redefined.</span>
          </h2>
          <p className="text-void-gray text-base leading-relaxed max-w-md">
            From rich espresso to silky iced creations, every cup is crafted for the perfect moment.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative aspect-[4/5] overflow-hidden"
        >
          <img
            src="/assets/images/iced-mocha.jpg"
            alt="VOID.CAFE signature coffee"
            className="w-full h-full object-cover"
          />
        </motion.div>
      </div>
    </section>
  )
}
