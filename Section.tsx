import { ReactNode } from 'react'
import { ScrollReveal } from './ScrollAnimations'

type Props = {
  title?: string
  subtitle?: string
  children: ReactNode
  className?: string
  variant?: 'default' | 'mesh'
  align?: 'left' | 'center'
}

export default function Section({ title, subtitle, children, className, variant = 'default', align = 'left' }: Props) {
  return (
    <section className={`container-px mx-auto section-spacing ${className ?? ''}`}>
      {(title || subtitle) && (
        <div className={align === 'center' ? 'text-center mx-auto' : ''}>
          {title && (
            <ScrollReveal delay={0.1}>
              <h2 className="section-title">{title}</h2>
            </ScrollReveal>
          )}
          {subtitle && (
            <ScrollReveal delay={0.2}>
              <p className={`section-subtitle ${align === 'center' ? 'mx-auto' : ''}`}>{subtitle}</p>
            </ScrollReveal>
          )}
        </div>
      )}
      <div className={`${title || subtitle ? 'mt-8' : ''} ${variant === 'mesh' ? 'rounded-3xl p-6 sm:p-10 mesh-gradient' : ''}`}>{children}</div>
    </section>
  )
}




