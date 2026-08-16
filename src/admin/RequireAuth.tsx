import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { supabase } from '@/lib/supabase'
import type { Session } from '@supabase/supabase-js'

/**
 * Wraps every /admin/* route (except the login page itself).
 * - No session -> redirect to /admin (login).
 * - Listens for sign-out events so Back button never reveals stale admin UI.
 * - Loads nothing from the database until a session is confirmed.
 */
export default function RequireAuth({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<Session | null | 'loading'>('loading')

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session))

    const { data: listener } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession)
    })

    return () => listener.subscription.unsubscribe()
  }, [])

  if (session === 'loading') {
    return (
      <div className="min-h-screen bg-void-black flex items-center justify-center text-void-gray text-sm">
        Checking access…
      </div>
    )
  }

  if (!session) {
    return <Navigate to="/admin" replace />
  }

  return <>{children}</>
}
