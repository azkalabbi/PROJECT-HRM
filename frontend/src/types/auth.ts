export type UserRole = 'admin_hr' | 'manager' | 'karyawan'

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  jabatan?: string
}

export const ROLE_LABELS: Record<UserRole, string> = {
  admin_hr: 'Admin HR',
  manager: 'Manager',
  karyawan: 'Karyawan',
}
