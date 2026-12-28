import { AlertCircle } from 'lucide-react'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'

interface ErrorStateProps {
  title?: string
  description?: string
  onRetry?: () => void
}

export function ErrorState({
  title = 'Terjadi kesalahan',
  description = 'Data belum dapat dimuat saat ini. Silakan coba kembali.',
  onRetry,
}: ErrorStateProps) {
  return (
    <Alert variant="destructive" className="my-2">
      <AlertCircle className="h-4 w-4" />
      <AlertTitle>{title}</AlertTitle>
      <AlertDescription className="mt-1 space-y-3">
        <p>{description}</p>
        {onRetry ? (
          <Button type="button" variant="outline" size="sm" onClick={onRetry}>
            Coba Lagi
          </Button>
        ) : null}
      </AlertDescription>
    </Alert>
  )
}
