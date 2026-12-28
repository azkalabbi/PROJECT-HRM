import { CalendarCheck } from 'lucide-react'
import { PlaceholderPage } from '@/components/shared/PlaceholderPage'

export function AbsensiPage() {
  return (
    <PlaceholderPage
      title="Absensi"
      description="Halaman placeholder untuk modul kehadiran dan absensi."
      icon={<CalendarCheck className="h-5 w-5" />}
    />
  )
}
