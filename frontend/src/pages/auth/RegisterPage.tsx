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
import { UserPlus } from 'lucide-react'

export function RegisterPage() {
  return (
    <Card className="w-full">
      <CardHeader className="space-y-1">
        <CardTitle className="text-xl">Daftar Akun</CardTitle>
        <CardDescription>
          Halaman registrasi placeholder untuk HRM Sakma.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <EmptyState
          icon={<UserPlus className="h-5 w-5" />}
          title="Form registrasi belum tersedia"
          description="Alur dan field pendaftaran masih menunggu PRD final serta kontrak API dari tim backend."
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
