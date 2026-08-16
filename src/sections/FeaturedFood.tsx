import { motion } from 'framer-motion'

export default function FeaturedFood() {
  return (
    <section className="relative h-[80vh] min-h-[560px] overflow-hidden">
      <motion.img
        initial={{ scale: 1.1 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
        src="/assets/images/chicken-burger.jpg"
        alt="VOID.CAFE signature food"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-void-black via-void-black/50 to-transparent" />

      <div className="relative z-10 h-full container-void flex flex-col justify-center max-w-xl">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="eyebrow mb-6"
        >
          Made to Crave
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="section-heading mb-6"
        >
          Bold flavors.
          <br />
          Premium ingredients.
          <br />
          <span className="text-void-gray">Crafted with intention.</span>
        </motion.h2>
        <motion.a
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          href="#menu"
          className="btn-outline w-fit"
        >
          View Menu
        </motion.a>
      </div>
    </section>
  )
}
