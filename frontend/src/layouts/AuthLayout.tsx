import { Outlet, Link } from 'react-router-dom'
import { Building2 } from 'lucide-react'

export function AuthLayout() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-muted/40 px-4 py-10">
      <div className="w-full max-w-md space-y-6">
        <div className="flex flex-col items-center text-center">
          <Link
            to="/login"
            className="flex items-center gap-2 text-foreground transition-opacity hover:opacity-80"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Building2 className="h-5 w-5" />
            </span>
            <span className="text-lg font-semibold tracking-tight">HRM Sakma</span>
          </Link>
          <p className="mt-2 text-xs text-muted-foreground">
            Fondasi antarmuka netral — menunggu desain hi-fi final
          </p>
        </div>

        <Outlet />

        <p className="text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} HRM Sakma
        </p>
      </div>
    </div>
  )
}
