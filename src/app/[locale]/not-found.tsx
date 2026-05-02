import { Link } from '@/i18n/navigation'

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-6 text-center">
      <p className="font-mono text-sm text-fg-subtle">404</p>
      <h2 className="text-2xl font-semibold text-foreground">Page not found</h2>
      <Link
        href="/"
        className="inline-flex h-11 items-center rounded-lg border border-border px-6 font-medium text-foreground transition-colors duration-fast hover:bg-bg-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        Go home
      </Link>
    </div>
  )
}
