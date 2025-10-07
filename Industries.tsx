import { industries as industriesData } from '../lib/content'
import { Link } from 'react-router-dom'

export default function Industries() {
  return (
    <section className="container-px mx-auto py-16">
      <h1 className="text-3xl font-semibold">Industries</h1>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Object.entries(industriesData).map(([title, items]) => (
          <div key={title} className="rounded-xl border border-slate-200 p-6">
            <div className="font-medium">{title}</div>
            <ul className="mt-3 text-sm text-slate-600 list-disc pl-5 space-y-1">
              {items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
            <div className="mt-4">
              <Link to="/services" className="text-sky-700 text-sm">Explore related services →</Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}


