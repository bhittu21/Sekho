export function Skeleton({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`relative overflow-hidden rounded-control bg-paper-2 ${className}`}>
      <div className="absolute inset-0 animate-shimmer bg-linear-to-r from-transparent via-ink/5 to-transparent" />
    </div>
  )
}
