/**
 * S-01 placeholder screen. Real modules (research hub, portfolio, auth)
 * arrive in S-02+ per IMPLEMENTATION_PLAN.md.
 */
export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="border-b border-slate-800 px-6 py-4">
        <h1 className="text-lg font-semibold">Crypto Research &amp; Portfolio Tool</h1>
      </header>
      <main className="px-6 py-8">
        <p className="max-w-prose text-sm text-slate-400">
          Scaffold ready (S-01). Research hub and portfolio modules are implemented
          in later steps. Supabase client wiring lives in{' '}
          <code className="rounded bg-slate-800 px-1 py-0.5 text-slate-200">
            src/lib/supabase.ts
          </code>
          .
        </p>
      </main>
    </div>
  )
}
