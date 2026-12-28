import { LayoutDashboard, Users, CalendarCheck, CalendarDays, Wallet, Bot } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAuth } from '@/contexts/AuthContext'
import { ROLE_LABELS } from '@/types/auth'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { PlaceholderPage } from '@/components/shared/PlaceholderPage'

const QUICK_MODULES = [
  {
    to: '/karyawan',
    title: 'Karyawan',
    description: 'Direktori dan manajemen data karyawan.',
    icon: Users,
  },
  {
    to: '/absensi',
    title: 'Absensi',
    description: 'Ringkasan kehadiran dan log absensi.',
    icon: CalendarCheck,
  },
  {
    to: '/cuti',
    title: 'Cuti',
    description: 'Pengajuan dan persetujuan cuti.',
    icon: CalendarDays,
  },
  {
    to: '/payroll',
    title: 'Payroll',
    description: 'Penggajian dan slip gaji.',
    icon: Wallet,
  },
  {
    to: '/ai-assistant',
    title: 'AI Assistant',
    description: 'Asisten pintar untuk informasi HR.',
    icon: Bot,
  },
]

export function DashboardPage() {
  const { user, role } = useAuth()

  return (
    <PlaceholderPage
      title="Dashboard"
      description="Ringkasan awal workspace HRM Sakma."
      badgeText="Fondasi UI"
      icon={<LayoutDashboard className="h-5 w-5" />}
    >
      <div className="space-y-6">
        <Card>
          <CardHeader className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle className="text-base">
                Selamat datang, {user?.name ?? 'Pengguna'}
              </CardTitle>
              <CardDescription>
                Autentikasi masih berjalan dalam mode placeholder berbasis memori lokal.
              </CardDescription>
            </div>
            {role ? <Badge variant="outline">Role aktif: {ROLE_LABELS[role]}</Badge> : null}
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            Gunakan menu navigasi atau pintasan modul di bawah untuk meninjau struktur route dan responsivitas layout.
          </CardContent>
        </Card>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {QUICK_MODULES.map((item) => {
            const Icon = item.icon
            return (
              <Link key={item.to} to={item.to} className="group block focus:outline-none">
                <Card className="h-full transition-colors group-hover:bg-accent/50 group-focus-visible:ring-2 group-focus-visible:ring-ring">
                  <CardHeader className="space-y-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-md bg-muted text-foreground">
                      <Icon className="h-4 w-4" />
                    </div>
                    <CardTitle className="text-base">{item.title}</CardTitle>
                    <CardDescription>{item.description}</CardDescription>
                  </CardHeader>
                </Card>
              </Link>
            )
          })}
        </div>
      </div>
    </PlaceholderPage>
  )
}
