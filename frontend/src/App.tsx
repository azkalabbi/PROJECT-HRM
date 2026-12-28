import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider } from '@/contexts/AuthContext'
import { AuthLayout } from '@/layouts/AuthLayout'
import { AppLayout } from '@/layouts/AppLayout'
import { Toaster } from '@/components/ui/sonner'
import { LoginPage } from '@/pages/auth/LoginPage'
import { RegisterPage } from '@/pages/auth/RegisterPage'
import { ForgotPasswordPage } from '@/pages/auth/ForgotPasswordPage'
import { DashboardPage } from '@/pages/app/DashboardPage'
import { KaryawanPage } from '@/pages/app/KaryawanPage'
import { AbsensiPage } from '@/pages/app/AbsensiPage'
import { CutiPage } from '@/pages/app/CutiPage'
import { PayrollPage } from '@/pages/app/PayrollPage'
import { AiAssistantPage } from '@/pages/app/AiAssistantPage'

export function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Default redirect */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />

          {/* Auth routes */}
          <Route element={<AuthLayout />}>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          </Route>

          {/* App routes */}
          <Route element={<AppLayout />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/karyawan" element={<KaryawanPage />} />
            <Route path="/absensi" element={<AbsensiPage />} />
            <Route path="/cuti" element={<CutiPage />} />
            <Route path="/payroll" element={<PayrollPage />} />
            <Route path="/ai-assistant" element={<AiAssistantPage />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </BrowserRouter>
      <Toaster richColors position="top-right" />
    </AuthProvider>
  )
}

export default App
