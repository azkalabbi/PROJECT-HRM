import type { ReactNode } from 'react'
import { ShieldAlert } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { ROLE_LABELS, type UserRole } from '@/types/auth'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'

interface RoleGuardProps {
  allowedRoles: UserRole[]
  children: ReactNode
  fallback?: ReactNode
}

/**
 * Pembatas tampilan berdasarkan role user aktif (UI-level guard).
 * Catatan: validasi keamanan/otorisasi sesungguhnya tetap wajib dilakukan di backend.
 */
export function RoleGuard({
  allowedRoles,
  children,
  fallback,
}: RoleGuardProps) {
  const { role } = useAuth()

  if (!role || !allowedRoles.includes(role)) {
    if (fallback) {
      return <>{fallback}</>
    }

    return (
      <Alert>
        <ShieldAlert className="h-4 w-4" />
        <AlertTitle>Akses dibatasi</AlertTitle>
        <AlertDescription>
          Halaman atau bagian ini hanya tersedia untuk role:{' '}
          {allowedRoles.map((r) => ROLE_LABELS[r]).join(', ')}.
        </AlertDescription>
      </Alert>
    )
  }

  return <>{children}</>
}
