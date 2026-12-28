import { CalendarDays } from 'lucide-react'
import { PlaceholderPage } from '@/components/shared/PlaceholderPage'

export function CutiPage() {
  return (
    <PlaceholderPage
      title="Cuti"
      description="Halaman placeholder untuk modul pengajuan dan persetujuan cuti."
      icon={<CalendarDays className="h-5 w-5" />}
    />
  )
}
