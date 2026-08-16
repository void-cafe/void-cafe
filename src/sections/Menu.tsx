import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useMenuCategories, useMenuItems } from '@/hooks/useContent'

export default function Menu() {
  const { data: categories } = useMenuCategories()
  const { data: items } = useMenuItems()
  const [active, setActive] = useState<string>('all')

  const visible = useMemo(() => {
    const available = items.filter((i) => i.is_available)
    if (active === 'all') return available
    return available.filter((i) => i.category_id === active)
  }, [items, active])

  return (
    <section id="menu" className="py-28 sm:py-36 bg-void-black">
      <div className="container-void">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-8 mb-16">
          <div>
            <p className="eyebrow mb-6">Signatures</p>
            <h2 className="section-heading">Crafted to be remembered.</h2>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 mb-14">
          <FilterButton active={active === 'all'} onClick={() => setActive('all')}>
            All
          </FilterButton>
          {categories.map((c) => (
            <FilterButton key={c.id} active={active === c.id} onClick={() => setActive(c.id)}>
              {c.label}
            </FilterButton>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14"
          >
            {visible.map((item) => (
              <div key={item.id} className="group">
                <div className="relative aspect-[4/3] overflow-hidden mb-5 bg-void-panel">
                  {item.image_url && (
                    <img
                      src={item.image_url}
                      alt={item.name}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 ease-void group-hover:scale-105"
                    />
                  )}
                  {item.is_featured && (
                    <span className="absolute top-4 left-4 text-[10px] tracking-widest2 uppercase bg-void-black/80 text-void-gold px-3 py-1.5">
                      Featured
                    </span>
                  )}
                </div>
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-display text-xl text-void-white">{item.name}</h3>
                  <span className="text-void-gold text-sm shrink-0 mt-1">{item.price_label}</span>
                </div>
                {item.description && (
                  <p className="text-void-gray text-sm mt-2 leading-relaxed">{item.description}</p>
                )}
              </div>
            ))}
            {visible.length === 0 && (
              <p className="text-void-gray col-span-full py-12 text-center">No items in this category yet.</p>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}

function FilterButton({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      onClick={onClick}
      className={`px-5 py-2.5 text-xs tracking-widest2 uppercase transition-colors duration-300 border focus-ring ${
        active
          ? 'border-void-gold text-void-gold'
          : 'border-void-line text-void-gray hover:text-void-white hover:border-void-white/40'
      }`}
    >
      {children}
    </button>
  )
}
