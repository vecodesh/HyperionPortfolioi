export default function Stats() {
  const stats = [
    ['11+', 'Industries'],
    ['99.95%', 'Uptime'],
    ['<1.8s', 'LCP'],
    ['24/7', 'Support'],
  ]
  return (
    <section className="container-px mx-auto py-10">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(([k, v]) => (
          <div key={k} className="rounded-xl border border-slate-200 p-6 bg-white text-center dark:bg-slate-900 dark:border-slate-800">
            <div className="text-3xl font-bold tracking-tight">{k}</div>
            <div className="text-sm text-slate-600 dark:text-slate-400 mt-1">{v}</div>
          </div>
        ))}
      </div>
    </section>
  )
}




