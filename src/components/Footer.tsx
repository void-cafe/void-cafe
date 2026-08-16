import type { BusinessSettings } from '@/types'

const LINKS = ['Home', 'Menu', 'About', 'Experience', 'Gallery', 'Offers', 'Contact']

export default function Footer({ settings }: { settings: BusinessSettings }) {
  return (
    <footer className="border-t border-void-line bg-void-charcoal">
      <div className="container-void py-16 grid gap-12 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <img src="/assets/images/void-logo.png" alt="VOID.CAFE" className="h-10 w-auto" />
            <span className="font-display text-2xl text-void-white">.CAFE</span>
          </div>
          <p className="text-void-gray text-sm tracking-wide uppercase">
            Where every moment has a taste.
          </p>
        </div>

        <div className="flex flex-col gap-2">
          {LINKS.map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              className="text-sm text-void-gray hover:text-void-white transition-colors w-fit"
            >
              {l}
            </a>
          ))}
        </div>

        <div className="flex flex-col gap-2 text-sm text-void-gray">
          <a href={settings.instagram_url} target="_blank" rel="noreferrer" className="hover:text-void-white w-fit">
            Instagram
          </a>
          <a
            href={`https://wa.me/${settings.whatsapp}`}
            target="_blank"
            rel="noreferrer"
            className="hover:text-void-white w-fit"
          >
            WhatsApp
          </a>
          <p className="text-void-gold mt-2">{settings.opening_hours}</p>
          <p>{settings.phone}</p>
        </div>
      </div>

      <div className="border-t border-void-line">
        <div className="container-void py-6 text-xs text-void-gray tracking-wide">
          © 2026 VOID.CAFE. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
