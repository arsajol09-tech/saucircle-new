import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const anon = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

export const isSupabaseConfigured = Boolean(url && anon)

// Only the public anon key is ever used in the browser.
// All access control is enforced by Postgres RLS, not by this client.
export const supabase = createClient(
  url ?? 'http://localhost:54321',
  anon ?? 'missing-anon-key',
  { auth: { persistSession: true, autoRefreshToken: true } }
)
