import { motion } from 'framer-motion'

const HIGHLIGHTS = ['Specialty Coffee', 'Signature Drinks', 'Premium Food', 'The Atmosphere']

export default function About({ text }: { text: string }) {
  return (
    <section id="about" className="py-28 sm:py-36 bg-void-black">
      <div className="container-void grid lg:grid-cols-2 gap-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="eyebrow mb-6">Welcome to Void</p>
          <h2 className="section-heading mb-8">Welcome to VOID</h2>
          <p className="text-void-gray text-lg leading-relaxed max-w-lg">{text}</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-px bg-void-line self-start">
          {HIGHLIGHTS.map((h, i) => (
            <motion.div
              key={h}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="bg-void-black p-8 min-h-[140px] flex items-end"
            >
              <h3 className="font-display text-xl text-void-white">{h}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
