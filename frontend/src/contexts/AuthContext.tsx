import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import { type User, type UserRole } from '@/types/auth'

interface AuthContextValue {
  user: User | null
  role: UserRole | null
  isAuthenticated: boolean
  isLoading: boolean
  /** Login placeholder berbasis state memori (tanpa menyimpan token/password). */
  loginAsRole: (role: UserRole) => void
  /** Ganti role aktif khusus pengembangan/preview UI. */
  switchRole: (role: UserRole) => void
  /** Logout placeholder yang mengosongkan state user di memori. */
  logout: () => void
}

const DUMMY_USERS: Record<UserRole, User> = {
  admin_hr: {
    id: 'demo-admin-hr',
    name: 'Admin HR (Demo)',
    email: 'admin.hr@example.local',
    role: 'admin_hr',
    jabatan: 'Human Resources Administrator',
  },
  manager: {
    id: 'demo-manager',
    name: 'Manager (Demo)',
    email: 'manager@example.local',
    role: 'manager',
    jabatan: 'Department Manager',
  },
  karyawan: {
    id: 'demo-karyawan',
    name: 'Karyawan (Demo)',
    email: 'karyawan@example.local',
    role: 'karyawan',
    jabatan: 'Staff',
  },
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

/**
 * AuthProvider sementara (PLACEHOLDER).
 *
 * Catatan penting:
 * - Autentikasi masih menggunakan state dummy di memori sampai kontrak API backend siap.
 * - Dilarang menyimpan password, API key, token, atau data karyawan asli di
 *   localStorage maupun sessionStorage.
 * - Saat integrasi backend selesai, ganti fungsi di bawah dengan panggilan Axios (`@/lib/api`)
 *   berbasis cookie/session.
 */
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(DUMMY_USERS.admin_hr)
  const [isLoading] = useState(false)

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      role: user?.role ?? null,
      isAuthenticated: Boolean(user),
      isLoading,
      loginAsRole: (role) => setUser(DUMMY_USERS[role]),
      switchRole: (role) => setUser(DUMMY_USERS[role]),
      logout: () => setUser(null),
    }),
    [user, isLoading],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth harus digunakan di dalam AuthProvider')
  }
  return context
}
