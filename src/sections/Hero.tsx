import { motion } from 'framer-motion'

export default function Hero({
  line1,
  line2,
  description,
}: {
  line1: string
  line2: string
  description: string
}) {
  return (
    <section id="home" className="relative h-[100svh] min-h-[640px] w-full overflow-hidden">
      <motion.div
        initial={{ scale: 1.15 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0"
      >
        <img
          src="/assets/images/signature-burger.jpg"
          alt="VOID.CAFE signature dish"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-void-black via-void-black/60 to-void-black/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-void-black/70 via-transparent to-void-black/40" />
      </motion.div>

      <div className="relative z-10 h-full flex flex-col justify-end container-void pb-24 sm:pb-28">
        <motion.img
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          src="/assets/images/void-logo.png"
          alt=""
          aria-hidden="true"
          className="h-14 sm:h-16 w-auto mb-8"
        />

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="eyebrow mb-6"
        >
          Jeddah, Saudi Arabia — Open 24 Hours
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-5xl sm:text-6xl md:text-8xl font-medium text-void-white leading-[0.95] max-w-4xl"
        >
          {line1}
          <br />
          {line2}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 max-w-md text-void-gray text-base sm:text-lg leading-relaxed"
        >
          {description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-wrap gap-4"
        >
          <a href="#menu" className="btn-gold">
            Explore Menu
          </a>
          <a href="#reservation" className="btn-outline">
            Book a Table
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 1 }}
        className="absolute bottom-8 right-6 sm:right-10 lg:right-16 z-10 flex flex-col items-center gap-3"
      >
        <span className="text-[10px] tracking-widest2 uppercase text-void-gray rotate-90 origin-center translate-y-4">
          Scroll
        </span>
        <span className="w-px h-10 bg-gradient-to-b from-void-gold to-transparent" />
      </motion.div>
    </section>
  )
}
