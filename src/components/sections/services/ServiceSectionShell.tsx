import { Container } from '@/components/layout/Container'

interface ServiceSectionShellProps {
  id: string
  index: string
  total: string
  tag: string
  children: React.ReactNode
}

export function ServiceSectionShell({ id, index, total, tag, children }: ServiceSectionShellProps) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-border py-24">
      <Container>
        <div className="sticky top-24 z-20 -mx-6 mb-12 flex items-center gap-4 bg-background/90 px-6 py-3 backdrop-blur-md md:-mx-8 md:mb-16 md:px-8">
          <span className="font-mono text-sm text-fg-muted">
            {index} / {total}
          </span>
          <span className="h-px flex-1 bg-border" aria-hidden="true" />
          <span className="font-mono text-xs uppercase tracking-widest text-accent">{tag}</span>
        </div>
        {children}
      </Container>
    </section>
  )
}
