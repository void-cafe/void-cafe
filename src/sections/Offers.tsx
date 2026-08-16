import { motion } from 'framer-motion'
import { useOffers } from '@/hooks/useContent'

export default function Offers() {
  const { data: offers } = useOffers()

  if (offers.length === 0) return null

  return (
    <section id="offers" className="py-28 sm:py-36 bg-void-black">
      <div className="container-void">
        <p className="eyebrow mb-6">Offers</p>
        <h2 className="section-heading mb-16">Limited time.</h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {offers.map((offer, i) => (
            <motion.div
              key={offer.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="group"
            >
              {offer.image_url && (
                <div className="aspect-[4/3] overflow-hidden mb-5">
                  <img
                    src={offer.image_url}
                    alt={offer.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-void group-hover:scale-105"
                  />
                </div>
              )}
              <h3 className="font-display text-2xl text-void-white mb-2">{offer.title}</h3>
              {offer.description && (
                <p className="text-void-gray text-sm leading-relaxed">{offer.description}</p>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
