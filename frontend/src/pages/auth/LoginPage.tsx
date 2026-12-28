import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { useAuth } from '@/contexts/AuthContext'
import { ROLE_LABELS, type UserRole } from '@/types/auth'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Info } from 'lucide-react'

const DEV_ROLES: UserRole[] = ['admin_hr', 'manager', 'karyawan']

export function LoginPage() {
  const { loginAsRole } = useAuth()
  const navigate = useNavigate()

  const handleDemoLogin = (role: UserRole) => {
    loginAsRole(role)
    toast.success(`Masuk sebagai ${ROLE_LABELS[role]} (mode placeholder)`)
    navigate('/dashboard')
  }

  return (
    <Card className="w-full">
      <CardHeader className="space-y-1">
        <CardTitle className="text-xl">Masuk ke HRM Sakma</CardTitle>
        <CardDescription>
          Halaman autentikasi placeholder. Form login final menunggu kontrak API backend dan desain hi-fi.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Alert>
          <Info className="h-4 w-4" />
          <AlertTitle>Mode Pengembangan</AlertTitle>
          <AlertDescription>
            Pilih salah satu role dummy di bawah untuk masuk ke dashboard. Tidak ada password atau token yang disimpan di browser.
          </AlertDescription>
        </Alert>

        <div className="grid gap-2">
          {DEV_ROLES.map((role) => (
            <Button
              key={role}
              type="button"
              variant={role === 'admin_hr' ? 'default' : 'outline'}
              className="w-full justify-between"
              onClick={() => handleDemoLogin(role)}
            >
              <span>Masuk sebagai {ROLE_LABELS[role]}</span>
              <span className="text-xs opacity-75">Demo</span>
            </Button>
          ))}
        </div>
      </CardContent>
      <CardFooter className="flex flex-wrap items-center justify-between gap-2 text-sm text-muted-foreground">
        <Link to="/forgot-password" className="hover:text-foreground underline-offset-4 hover:underline">
          Lupa kata sandi?
        </Link>
        <Link to="/register" className="hover:text-foreground underline-offset-4 hover:underline">
          Daftar akun
        </Link>
      </CardFooter>
    </Card>
  )
}
