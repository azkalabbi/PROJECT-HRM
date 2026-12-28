import type { ReactNode } from 'react'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { EmptyState } from '@/components/shared/EmptyState'

interface PlaceholderPageProps {
  title: string
  description: string
  icon?: ReactNode
  badgeText?: string
  note?: string
  children?: ReactNode
}

export function PlaceholderPage({
  title,
  description,
  icon,
  badgeText = 'Placeholder',
  note = 'Konten dan form bisnis pada halaman ini akan dilengkapi setelah PRD final dan desain hi-fi tersedia.',
  children,
}: PlaceholderPageProps) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            {title}
          </h1>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
        <Badge variant="secondary" className="w-fit">
          {badgeText}
        </Badge>
      </div>

      {children ?? (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">{title}</CardTitle>
            <CardDescription>Modul siap dihubungkan ke API backend</CardDescription>
          </CardHeader>
          <CardContent>
            <EmptyState
              icon={icon}
              title={`Halaman ${title} dalam tahap fondasi`}
              description={note}
            />
          </CardContent>
        </Card>
      )}
    </div>
  )
}
