import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import type { Reservation } from '@/types'

export default function AdminReservations() {
  const [reservations, setReservations] = useState<Reservation[]>([])

  async function load() {
    const { data } = await supabase.from('reservations').select('*').order('created_at', { ascending: false })
    if (data) setReservations(data as Reservation[])
  }

  useEffect(() => {
    load()
  }, [])

  async function updateStatus(id: string, status: Reservation['status']) {
    await supabase.from('reservations').update({ status }).eq('id', id)
    load()
  }

  return (
    <div>
      <h1 className="font-display text-3xl mb-8">Reservations</h1>

      <div className="grid gap-3">
        {reservations.map((r) => (
          <div key={r.id} className="bg-void-black border border-void-line p-4 flex flex-wrap items-center gap-4">
            <div className="flex-1 min-w-[180px]">
              <p className="font-medium">{r.name}</p>
              <p className="text-xs text-void-gray">{r.phone}</p>
            </div>
            <p className="text-sm">{r.date} · {r.time}</p>
            <p className="text-sm text-void-gray">{r.guests} guests</p>
            {r.special_request && <p className="text-xs text-void-gray max-w-xs truncate">{r.special_request}</p>}
            <select
              value={r.status}
              onChange={(e) => updateStatus(r.id, e.target.value as Reservation['status'])}
              className="input-void !py-1.5 !text-sm ml-auto"
            >
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
        ))}
        {reservations.length === 0 && <p className="text-void-gray text-sm">No reservations yet.</p>}
      </div>
    </div>
  )
}
