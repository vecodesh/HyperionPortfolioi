export default function Marquee() {
  const items = ['AI', 'Web', 'Mobile', 'Cloud', 'APIs', 'CRM', 'ERP']
  return (
    <div className="relative overflow-hidden py-6 border-y border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/40">
      <div className="[mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <ul className="flex gap-10 animate-[marquee_22s_linear_infinite] whitespace-nowrap text-slate-600 dark:text-slate-400">
          {Array.from({ length: 2 }).map((_, i) => (
            <li key={i} className="flex gap-10">
              {items.map((x) => (
                <span key={x + i} className="text-sm tracking-wider uppercase">{x}</span>
              ))}
            </li>
          ))}
        </ul>
      </div>
      <style>
        {`@keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }`}
      </style>
    </div>
  )
}




