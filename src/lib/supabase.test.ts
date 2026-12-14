import { describe, it, expect, vi, beforeEach } from 'vitest'

/**
 * S-01 scope: verify env-var wiring only. `createClient` is mocked so the
 * test makes no network call and needs no real Supabase project. A live
 * connection check is out of scope for S-01 (and would need credentials).
 */
const createClientMock = vi.fn((..._args: unknown[]) => ({ __mockSupabaseClient: true }))

vi.mock('@supabase/supabase-js', () => ({
  createClient: (...args: unknown[]) => createClientMock(...args),
}))

beforeEach(() => {
  createClientMock.mockClear()
  vi.resetModules()
})

describe('supabase client wiring', () => {
  it('creates the client from VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY', async () => {
    vi.stubEnv('VITE_SUPABASE_URL', 'https://test-project.supabase.co')
    vi.stubEnv('VITE_SUPABASE_ANON_KEY', 'test-anon-key')

    const { supabase } = await import('./supabase')

    expect(createClientMock).toHaveBeenCalledTimes(1)
    expect(createClientMock).toHaveBeenCalledWith(
      'https://test-project.supabase.co',
      'test-anon-key',
    )
    expect(supabase).toEqual({ __mockSupabaseClient: true })
  })

  it('never hardcodes credentials — different env values are passed through', async () => {
    vi.stubEnv('VITE_SUPABASE_URL', 'https://another-project.supabase.co')
    vi.stubEnv('VITE_SUPABASE_ANON_KEY', 'another-anon-key')

    await import('./supabase')

    expect(createClientMock).toHaveBeenCalledWith(
      'https://another-project.supabase.co',
      'another-anon-key',
    )
  })

  it('throws a helpful error when env vars are missing', async () => {
    vi.stubEnv('VITE_SUPABASE_URL', '')
    vi.stubEnv('VITE_SUPABASE_ANON_KEY', '')

    await expect(import('./supabase')).rejects.toThrow(/VITE_SUPABASE_URL/)
  })
})
