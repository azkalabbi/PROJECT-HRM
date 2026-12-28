import { Wallet } from 'lucide-react'
import { PlaceholderPage } from '@/components/shared/PlaceholderPage'
import { RoleGuard } from '@/components/shared/RoleGuard'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { EmptyState } from '@/components/shared/EmptyState'

export function PayrollPage() {
  return (
    <PlaceholderPage
      title="Payroll"
      description="Halaman placeholder untuk modul penggajian."
      icon={<Wallet className="h-5 w-5" />}
    >
      <RoleGuard allowedRoles={['admin_hr', 'manager', 'karyawan']}>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Payroll</CardTitle>
            <CardDescription>Modul siap dihubungkan ke API backend</CardDescription>
          </CardHeader>
          <CardContent>
            <EmptyState
              icon={<Wallet className="h-5 w-5" />}
              title="Halaman Payroll dalam tahap fondasi"
              description="Skema kalkulasi gaji, komponen tunjangan, dan hak akses per role menunggu PRD final."
            />
          </CardContent>
        </Card>
      </RoleGuard>
    </PlaceholderPage>
  )
}
