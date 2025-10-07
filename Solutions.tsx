import Section from '../components/Section'
import { motion } from 'framer-motion'

const tiles = [
  {
    title: 'Gen AI Acceleration',
    desc: 'Rapid pilots and productionization of AI copilots, RAG, and agents.',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&auto=format&fit=crop'
  },
  {
    title: 'Commerce Accelerator',
    desc: 'Headless commerce with personalization, search, and payments.',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&auto=format&fit=crop'
  },
  {
    title: 'Data & Intelligence',
    desc: 'Modern data stack: ingestion, warehousing, governance, BI.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&auto=format&fit=crop'
  },
  {
    title: 'Platform Engineering',
    desc: 'Cloud infra, DevEx platforms, golden paths, paved roads.',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&auto=format&fit=crop'
  },
  {
    title: 'Experience Design',
    desc: 'Design systems, accessibility, and conversion‑focused UX.',
    image: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=1200&auto=format&fit=crop'
  },
  {
    title: 'Mobile First',
    desc: 'High‑performance cross‑platform apps and PWAs.',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=1200&auto=format&fit=crop'
  }
]

export default function Solutions() {
  return (
    <div>
      <Section title="Solutions" subtitle="Outcome‑focused bundles to accelerate business impact.">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {tiles.map((t, i) => (
            <motion.div
              key={t.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="group rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/40"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img src={t.image} alt={t.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
              </div>
              <div className="p-5">
                <div className="font-semibold">{t.title}</div>
                <div className="mt-2 text-sm text-slate-600 dark:text-slate-400">{t.desc}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>
    </div>
  )
}



