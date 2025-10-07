import { Link } from 'react-router-dom'
import Section from './Section'
import { blogPosts } from '../lib/content'

export default function InsightsStrip() {
  const featured = blogPosts.filter(b => b.featured).slice(0, 4)

  return (
    <Section title="Insights" subtitle="Explore ideas, strategies, and engineering know‑how." align="center" variant="mesh">
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {featured.map((b) => (
          <Link
            key={b.id}
            to={`/insights#${b.id}`}
            className="group rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 overflow-hidden no-underline shadow-lg hover:shadow-xl transition-shadow"
          >
            <div className="aspect-[4/3] overflow-hidden relative">
              <img
                src={b.image}
                alt={b.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute top-3 left-3 inline-flex items-center gap-2">
                <span className="badge badge-primary">{b.category}</span>
                <span className="badge badge-secondary">{b.readTime}</span>
              </div>
            </div>
            <div className="p-4">
              <div className="text-xs uppercase tracking-wide text-slate-500">{b.category} · {b.readTime}</div>
              <div className="mt-2 font-semibold text-slate-900 dark:text-slate-100 line-clamp-2">{b.title}</div>
              <div className="mt-2 text-sm text-slate-600 dark:text-slate-400 line-clamp-2">{b.excerpt}</div>
            </div>
          </Link>
        ))}
      </div>
      <div className="mt-8 text-center">
        <Link to="/insights" className="btn-outline">Explore all insights</Link>
      </div>
    </Section>
  )
}


