import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { EmptyState } from '@/components/shared/EmptyState'
import { KeyRound } from 'lucide-react'

export function ForgotPasswordPage() {
  return (
    <Card className="w-full">
      <CardHeader className="space-y-1">
        <CardTitle className="text-xl">Lupa Kata Sandi</CardTitle>
        <CardDescription>
          Halaman pemulihan kata sandi placeholder untuk HRM Sakma.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <EmptyState
          icon={<KeyRound className="h-5 w-5" />}
          title="Fitur reset kata sandi belum tersedia"
          description="Mekanisme pemulihan akun masih menunggu spesifikasi final dan integrasi layanan backend."
        />
      </CardContent>
      <CardFooter className="flex justify-center">
        <Button asChild variant="outline" className="w-full">
          <Link to="/login">Kembali ke halaman Masuk</Link>
        </Button>
      </CardFooter>
    </Card>
  )
}
