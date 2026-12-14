import { createClient, type SupabaseClient } from '@supabase/supabase-js'

/**
 * Single shared Supabase client for the whole app (S-01 scope: wiring only).
 *
 * Credentials come from env vars, never hardcoded:
 *   VITE_SUPABASE_URL       — project URL, e.g. https://<ref>.supabase.co
 *   VITE_SUPABASE_ANON_KEY  — anon/public key (safe for the client; RLS enforces access)
 *
 * The service-role key must NEVER appear here or anywhere client-side.
 * Copy .env.local.example to .env.local and fill in the values.
 */
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    'Supabase is not configured: VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY must be set. ' +
      'Copy .env.local.example to .env.local and fill in the values from your Supabase project settings.',
  )
}

export const supabase: SupabaseClient = createClient(supabaseUrl, supabaseAnonKey)
