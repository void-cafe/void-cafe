import { motion } from 'framer-motion'

const FEATURES = [
  { title: 'Specialty Coffee', text: 'Carefully crafted coffee for every mood.' },
  { title: 'Signature Drinks', text: 'Creative drinks designed to stand out.' },
  { title: 'Premium Food', text: 'Comfort food elevated with quality ingredients.' },
  { title: 'The Atmosphere', text: 'A space designed for moments worth staying for.' },
]

export default function Experience({ text }: { text: string }) {
  const lines = text.split('\n').filter(Boolean)

  return (
    <section id="experience" className="relative py-28 sm:py-36 bg-void-charcoal overflow-hidden">
      <div className="container-void">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="eyebrow mb-6"
        >
          The Void Experience
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="section-heading max-w-3xl"
        >
          {lines.map((l, i) => (
            <span key={i} className={i > 1 ? 'text-void-gray' : ''}>
              {l}
              <br />
            </span>
          ))}
        </motion.h2>

        <div className="mt-20 grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-void-line">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="bg-void-charcoal p-8 min-h-[220px] flex flex-col justify-between"
            >
              <span className="text-void-gold font-display text-xl">{`0${i + 1}`}</span>
              <div>
                <h3 className="font-display text-2xl text-void-white mb-2">{f.title}</h3>
                <p className="text-void-gray text-sm leading-relaxed">{f.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
