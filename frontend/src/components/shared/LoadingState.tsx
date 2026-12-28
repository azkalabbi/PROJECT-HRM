import { Skeleton } from '@/components/ui/skeleton'

interface LoadingStateProps {
  label?: string
  rows?: number
}

export function LoadingState({
  label = 'Memuat data...',
  rows = 3,
}: LoadingStateProps) {
  return (
    <div
      className="space-y-4 rounded-lg border border-border bg-card p-6"
      role="status"
      aria-live="polite"
    >
      <p className="text-sm text-muted-foreground">{label}</p>
      <div className="space-y-3">
        {Array.from({ length: rows }).map((_, idx) => (
          <div key={idx} className="space-y-2">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        ))}
      </div>
    </div>
  )
}
