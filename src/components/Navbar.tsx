import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Menu', href: '#menu' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Offers', href: '#offers' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-void ${
        scrolled
          ? 'bg-void-black/90 backdrop-blur-md border-b border-void-line'
          : 'bg-gradient-to-b from-void-black/60 to-transparent'
      }`}
    >
      <div className="container-void flex items-center justify-between h-20">
        <a href="#home" className="flex items-center gap-2.5 focus-ring">
          <img src="/assets/images/void-logo.png" alt="VOID.CAFE" className="h-8 w-auto" />
          <span className="font-display text-xl tracking-wide text-void-white hidden sm:inline">
            .CAFE
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-10">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-xs tracking-widest2 uppercase text-void-gray hover:text-void-white transition-colors duration-300 focus-ring"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a href="#reservation" className="hidden lg:inline-flex btn-gold">
          Book a Table
        </a>

        <button
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden relative w-9 h-9 flex flex-col justify-center items-end gap-1.5 focus-ring"
        >
          <span
            className={`h-px bg-void-white transition-all duration-300 ${open ? 'w-6 rotate-45 translate-y-[3px]' : 'w-6'}`}
          />
          <span className={`h-px bg-void-white transition-all duration-300 ${open ? 'opacity-0 w-6' : 'w-4'}`} />
          <span
            className={`h-px bg-void-white transition-all duration-300 ${open ? 'w-6 -rotate-45 -translate-y-[3px]' : 'w-6'}`}
          />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden overflow-hidden bg-void-black border-t border-void-line"
          >
            <div className="flex flex-col px-6 py-8 gap-6">
              {LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="text-lg font-display text-void-white"
                >
                  {l.label}
                </a>
              ))}
              <a href="#reservation" onClick={() => setOpen(false)} className="btn-gold mt-2">
                Book a Table
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
