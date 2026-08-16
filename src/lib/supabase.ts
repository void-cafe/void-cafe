import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as
  | string
  | undefined

if (!supabaseUrl || !supabaseAnonKey) {
  // This only throws in dev/build so misconfiguration is caught early.
  // Never hardcode real values here — they belong in .env (see .env.example).
  console.warn(
    '[VOID.CAFE] Supabase env vars are missing. Copy .env.example to .env and fill in your project URL + anon key.'
  )
}

export const supabase = createClient(
  supabaseUrl ?? '',
  supabaseAnonKey ?? ''
)
