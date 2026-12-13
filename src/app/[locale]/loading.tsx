export default function Loading() {
  return (
    <div className="flex min-h-[60dvh] items-center justify-center">
      <div
        className="size-8 animate-spin rounded-full border-2 border-border border-t-accent"
        role="status"
        aria-label="Loading"
      />
    </div>
  )
}
