import { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import {
  Bot,
  Building2,
  CalendarCheck,
  CalendarDays,
  LayoutDashboard,
  LogOut,
  Menu,
  Users,
  Wallet,
} from 'lucide-react'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'
import { useAuth } from '@/contexts/AuthContext'
import { ROLE_LABELS, type UserRole } from '@/types/auth'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/karyawan', label: 'Karyawan', icon: Users },
  { to: '/absensi', label: 'Absensi', icon: CalendarCheck },
  { to: '/cuti', label: 'Cuti', icon: CalendarDays },
  { to: '/payroll', label: 'Payroll', icon: Wallet },
  { to: '/ai-assistant', label: 'AI Assistant', icon: Bot },
]

const DEV_ROLES: UserRole[] = ['admin_hr', 'manager', 'karyawan']

interface SidebarContentProps {
  onNavigate?: () => void
}

function SidebarContent({ onNavigate }: SidebarContentProps) {
  const { user, role, switchRole, logout } = useAuth()
  const navigate = useNavigate()

  const handleRoleChange = (nextRole: string) => {
    if (DEV_ROLES.includes(nextRole as UserRole)) {
      switchRole(nextRole as UserRole)
      toast.info(`Role dev diubah ke ${ROLE_LABELS[nextRole as UserRole]}`)
    }
  }

  const handleLogout = () => {
    logout()
    onNavigate?.()
    toast.success('Berhasil keluar dari sesi demo')
    navigate('/login')
  }

  return (
    <div className="flex h-full flex-col">
      <div className="flex h-14 items-center gap-2 border-b border-sidebar-border px-4">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-sidebar-primary text-sidebar-primary-foreground">
          <Building2 className="h-4 w-4" />
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-sidebar-foreground">
            HRM Sakma
          </p>
          <p className="truncate text-[11px] text-muted-foreground">
            Workspace Netral
          </p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4" aria-label="Navigasi utama">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon
          return (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={onNavigate}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                    : 'text-sidebar-foreground/80 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground',
                )
              }
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span className="truncate">{item.label}</span>
            </NavLink>
          )
        })}
      </nav>

      <div className="space-y-3 border-t border-sidebar-border p-3">
        {/* Role switcher khusus development/preview UI */}
        <div className="space-y-1.5 rounded-md bg-muted/60 p-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
              Dev Role
            </span>
            <Badge variant="outline" className="text-[10px]">
              Placeholder
            </Badge>
          </div>
          <Select value={role ?? 'karyawan'} onValueChange={handleRoleChange}>
            <SelectTrigger className="h-8 w-full bg-background text-xs">
              <SelectValue placeholder="Pilih role" />
            </SelectTrigger>
            <SelectContent>
              {DEV_ROLES.map((itemRole) => (
                <SelectItem key={itemRole} value={itemRole} className="text-xs">
                  {ROLE_LABELS[itemRole]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center justify-between gap-2 px-1">
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-sidebar-foreground">
              {user?.name ?? 'Tamu'}
            </p>
            <p className="truncate text-xs text-muted-foreground">
              {role ? ROLE_LABELS[role] : 'Belum masuk'}
            </p>
          </div>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={handleLogout}
            aria-label="Keluar"
            title="Keluar"
          >
            <LogOut className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}

export function AppLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { role } = useAuth()

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-background">
      {/* Sidebar Desktop */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-sidebar-border bg-sidebar md:block">
        <SidebarContent />
      </aside>

      {/* Wrapper Konten */}
      <div className="flex min-h-screen flex-col md:pl-64">
        {/* Topbar */}
        <header className="sticky top-0 z-20 flex h-14 items-center justify-between gap-3 border-b border-border bg-background/95 px-4 backdrop-blur supports-[backdrop-filter]:bg-background/80 sm:px-6">
          <div className="flex items-center gap-2 md:hidden">
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  aria-label="Buka menu navigasi"
                >
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-72 p-0">
                <SheetHeader className="sr-only">
                  <SheetTitle>Menu Navigasi</SheetTitle>
                  <SheetDescription>
                    Daftar halaman utama aplikasi HRM Sakma.
                  </SheetDescription>
                </SheetHeader>
                <SidebarContent onNavigate={() => setMobileMenuOpen(false)} />
              </SheetContent>
            </Sheet>
            <span className="text-sm font-semibold text-foreground">
              HRM Sakma
            </span>
          </div>

          <div className="hidden text-sm text-muted-foreground md:block">
            Fondasi Frontend HRM Sakma
          </div>

          <div className="flex items-center gap-2">
            {role ? (
              <Badge variant="secondary" className="text-xs">
                {ROLE_LABELS[role]}
              </Badge>
            ) : null}
          </div>
        </header>

        {/* Konten Halaman */}
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
