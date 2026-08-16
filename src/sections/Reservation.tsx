import { useState } from 'react'
import { motion } from 'framer-motion'
import { supabase } from '@/lib/supabase'
import { hasSupabase } from '@/hooks/useContent'

type Status = 'idle' | 'submitting' | 'success' | 'error'

export default function Reservation() {
  const [status, setStatus] = useState<Status>('idle')
  const [form, setForm] = useState({
    name: '',
    phone: '',
    date: '',
    time: '',
    guests: 2,
    special_request: '',
  })

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('submitting')

    if (!hasSupabase) {
      // Demo mode: no backend connected yet.
      console.info('[VOID.CAFE] Reservation captured locally (Supabase not connected):', form)
      setStatus('success')
      return
    }

    const { error } = await supabase.from('reservations').insert([
      { ...form, status: 'pending' },
    ])
    setStatus(error ? 'error' : 'success')
  }

  return (
    <section id="reservation" className="py-28 sm:py-36 bg-void-charcoal">
      <div className="container-void grid lg:grid-cols-2 gap-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
        >
          <p className="eyebrow mb-6">Reservation</p>
          <h2 className="section-heading mb-6">Your table is waiting.</h2>
          <p className="text-void-gray max-w-sm leading-relaxed">
            Tell us when you'd like to visit and we'll take care of the rest. For urgent requests, reach us directly on WhatsApp.
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, delay: 0.1 }}
          onSubmit={handleSubmit}
          className="grid sm:grid-cols-2 gap-5"
        >
          <Field label="Name" required>
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="input-void"
            />
          </Field>
          <Field label="Phone" required>
            <input
              required
              type="tel"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="input-void"
            />
          </Field>
          <Field label="Date" required>
            <input
              required
              type="date"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              className="input-void"
            />
          </Field>
          <Field label="Time" required>
            <input
              required
              type="time"
              value={form.time}
              onChange={(e) => setForm({ ...form, time: e.target.value })}
              className="input-void"
            />
          </Field>
          <Field label="Guests" required>
            <input
              required
              type="number"
              min={1}
              value={form.guests}
              onChange={(e) => setForm({ ...form, guests: Number(e.target.value) })}
              className="input-void"
            />
          </Field>
          <Field label="Special Request" className="sm:col-span-2">
            <textarea
              rows={3}
              value={form.special_request}
              onChange={(e) => setForm({ ...form, special_request: e.target.value })}
              className="input-void resize-none"
            />
          </Field>

          <div className="sm:col-span-2 mt-2">
            <button type="submit" disabled={status === 'submitting'} className="btn-gold w-full sm:w-auto disabled:opacity-50">
              {status === 'submitting' ? 'Sending…' : 'Request a Reservation'}
            </button>
            {status === 'success' && (
              <p className="text-void-gold text-sm mt-4">Thank you — we've received your request.</p>
            )}
            {status === 'error' && (
              <p className="text-red-400 text-sm mt-4">Something went wrong. Please try again or WhatsApp us.</p>
            )}
          </div>
        </motion.form>
      </div>
    </section>
  )
}

function Field({
  label,
  required,
  className = '',
  children,
}: {
  label: string
  required?: boolean
  className?: string
  children: React.ReactNode
}) {
  return (
    <label className={`flex flex-col gap-2 ${className}`}>
      <span className="text-xs tracking-widest2 uppercase text-void-gray">
        {label}
        {required && <span className="text-void-gold"> *</span>}
      </span>
      {children}
    </label>
  )
}
