# PROJECT-HRM — REST API Contract

Dokumentasi kontrak REST API untuk monorepo `PROJECT-HRM` (Laravel + MySQL + Sanctum).  
Seluruh contoh payload dan response menggunakan **100% data dummy**.

---

## 1. Konvensi Umum

- **Base URL (Lokal)**: `http://localhost:8000/api`
- **Frontend Origin (CORS)**: `http://localhost:5173`
- **Authentication**: Laravel Sanctum Bearer Token
  - Header wajib untuk endpoint terproteksi:
    ```http
    Accept: application/json
    Content-Type: application/json
    Authorization: Bearer <plain_text_token>
    ```
- **Format Tanggal & Waktu**:
  - Date: `YYYY-MM-DD` (contoh: `2027-01-04`)
  - Timestamp: ISO 8601 UTC (contoh: `2027-01-04T08:00:00Z`)
  - Time: `HH:mm` atau `HH:mm:ss`
- **Format Nominal Uang**: String/number desimal 2 digit (disimpan di MySQL sebagai `DECIMAL(15,2)`).

### Format Response Standar

Sukses (single resource):
```json
{
  "message": "OK",
  "data": {}
}
```

Sukses (paginated list):
```json
{
  "data": [],
  "meta": {
    "current_page": 1,
    "per_page": 15,
    "total": 3,
    "last_page": 1
  }
}
```

Error (validasi `422 Unprocessable Content`):
```json
{
  "message": "The email field is required.",
  "errors": {
    "email": ["The email field is required."]
  }
}
```

Kode status HTTP utama:
| Kode | Keterangan |
| --- | --- |
| `200` | OK |
| `201` | Created |
| `401` | Unauthenticated (token hilang / tidak valid) |
| `403` | Forbidden (role tidak memiliki akses) |
| `404` | Not Found |
| `422` | Validation Error |
| `500` | Internal Server Error |

### Matriks Role

| Role | Deskripsi |
| --- | --- |
| `admin_hr` | Akses penuh data karyawan, divisi, jabatan, absensi, cuti, lembur, reimbursement, payroll, dashboard |
| `manager` | Akses data diri sendiri + lihat/approve pengajuan cuti, lembur, reimbursement bawahan langsung |
| `employee` | Akses data diri sendiri (absen, cuti, lembur, reimbursement, slip gaji, chat AI) |

---

## 2. Health Check

| Method | Endpoint | Auth | Deskripsi |
| --- | --- | --- | --- |
| `GET` | `/api/health` | Public | Memeriksa status layanan backend |

Contoh Response `200 OK`:
```json
{
  "status": "ok",
  "service": "hrm-backend"
}
```

---

## 3. Modul Auth (Sprint 1 — Detail Lengkap)

| Method | Endpoint | Auth | Role | Deskripsi |
| --- | --- | --- | --- | --- |
| `POST` | `/api/auth/login` | Public | Semua | Login & terbitkan Sanctum token |
| `POST` | `/api/auth/logout` | Bearer | Semua | Cabut token aktif saat ini |
| `GET` | `/api/auth/me` | Bearer | Semua | Profil user & relasi employee yang login |

### `POST /api/auth/login`

Request Body:
```json
{
  "email": "admin@sakma.test",
  "password": "password123",
  "device_name": "web-admin"
}
```

| Field | Tipe | Wajib | Keterangan |
| --- | --- | --- | --- |
| `email` | string (email) | Ya | Email akun terdaftar |
| `password` | string | Ya | Password akun |
| `device_name` | string | Tidak | Label token (default: `web`) |

Response `200 OK`:
```json
{
  "message": "Login berhasil.",
  "data": {
    "token": "1|dummySanctumTokenExampleXYZ1234567890",
    "token_type": "Bearer",
    "user": {
      "id": 1,
      "name": "Rina Wijaya",
      "email": "admin@sakma.test",
      "role": "admin_hr",
      "employee": {
        "id": 1,
        "employee_code": "SKM-001",
        "division": { "id": 2, "name": "Human Resources" },
        "position": { "id": 1, "name": "HR Manager" },
        "manager_id": null,
        "phone": "081200000001",
        "whatsapp_number": "6281200000001",
        "join_date": "2026-01-05",
        "status": "active"
      }
    }
  }
}
```

Response `422 Unprocessable Content` (kredensial salah):
```json
{
  "message": "Email atau password tidak valid.",
  "errors": {
    "email": ["Email atau password tidak valid."]
  }
}
```

### `POST /api/auth/logout`

Headers: `Authorization: Bearer <token>`

Request Body: Kosong

Response `200 OK`:
```json
{
  "message": "Logout berhasil."
}
```

Response `401 Unauthorized`:
```json
{
  "message": "Unauthenticated."
}
```

### `GET /api/auth/me`

Headers: `Authorization: Bearer <token>`

Response `200 OK`:
```json
{
  "data": {
    "id": 3,
    "name": "Budi Santoso",
    "email": "karyawan@sakma.test",
    "role": "employee",
    "employee": {
      "id": 3,
      "employee_code": "SKM-003",
      "division": { "id": 1, "name": "Engineering" },
      "position": { "id": 3, "name": "Software Engineer" },
      "manager": {
        "id": 2,
        "employee_code": "SKM-002",
        "name": "Dimas Pratama"
      },
      "phone": "081200000003",
      "whatsapp_number": "6281200000003",
      "base_salary": "8500000.00",
      "join_date": "2026-06-01",
      "status": "active"
    }
  }
}
```

---

## 4. Modul Master Data (Sprint 1 — Detail Lengkap)

### 4.1 Divisions

| Method | Endpoint | Auth | Role | Deskripsi |
| --- | --- | --- | --- | --- |
| `GET` | `/api/divisions` | Bearer | Semua | Daftar semua divisi |
| `POST` | `/api/divisions` | Bearer | `admin_hr` | Tambah divisi baru |
| `GET` | `/api/divisions/{id}` | Bearer | Semua | Detail satu divisi |
| `PUT` | `/api/divisions/{id}` | Bearer | `admin_hr` | Update divisi |
| `DELETE` | `/api/divisions/{id}` | Bearer | `admin_hr` | Hapus divisi (gagal `422`/`409` jika masih dipakai employee) |

#### `GET /api/divisions`
Query Params: `search` (opsional), `per_page` (opsional, default `15`)

Response `200 OK`:
```json
{
  "data": [
    {
      "id": 1,
      "name": "Engineering",
      "description": "Pengembangan perangkat lunak dan infrastruktur teknologi.",
      "employees_count": 2,
      "created_at": "2026-12-28T03:00:00Z",
      "updated_at": "2026-12-28T03:00:00Z"
    },
    {
      "id": 2,
      "name": "Human Resources",
      "description": "Pengelolaan SDM, rekrutmen, administrasi, dan payroll.",
      "employees_count": 1,
      "created_at": "2026-12-28T03:00:00Z",
      "updated_at": "2026-12-28T03:00:00Z"
    }
  ]
}
```

#### `POST /api/divisions`
Request Body:
```json
{
  "name": "Product Design",
  "description": "Tim UI/UX, riset pengguna, dan sistem desain."
}
```

Response `201 Created`:
```json
{
  "message": "Divisi berhasil ditambahkan.",
  "data": {
    "id": 4,
    "name": "Product Design",
    "description": "Tim UI/UX, riset pengguna, dan sistem desain.",
    "created_at": "2027-01-04T02:15:00Z",
    "updated_at": "2027-01-04T02:15:00Z"
  }
}
```

#### `PUT /api/divisions/{id}`
Request Body:
```json
{
  "name": "Product & Design",
  "description": "Tim manajemen produk, UI/UX, dan riset pengguna."
}
```

Response `200 OK`:
```json
{
  "message": "Divisi berhasil diperbarui.",
  "data": {
    "id": 4,
    "name": "Product & Design",
    "description": "Tim manajemen produk, UI/UX, dan riset pengguna.",
    "created_at": "2027-01-04T02:15:00Z",
    "updated_at": "2027-01-04T02:20:00Z"
  }
}
```

#### `DELETE /api/divisions/{id}`
Response `200 OK`:
```json
{
  "message": "Divisi berhasil dihapus."
}
```

### 4.2 Positions

| Method | Endpoint | Auth | Role | Deskripsi |
| --- | --- | --- | --- | --- |
| `GET` | `/api/positions` | Bearer | Semua | Daftar semua jabatan |
| `POST` | `/api/positions` | Bearer | `admin_hr` | Tambah jabatan baru |
| `GET` | `/api/positions/{id}` | Bearer | Semua | Detail satu jabatan |
| `PUT` | `/api/positions/{id}` | Bearer | `admin_hr` | Update jabatan |
| `DELETE` | `/api/positions/{id}` | Bearer | `admin_hr` | Hapus jabatan |

#### `GET /api/positions`
Response `200 OK`:
```json
{
  "data": [
    {
      "id": 1,
      "name": "HR Manager",
      "description": "Memimpin operasional sumber daya manusia dan payroll.",
      "employees_count": 1,
      "created_at": "2026-12-28T03:00:00Z",
      "updated_at": "2026-12-28T03:00:00Z"
    },
    {
      "id": 2,
      "name": "Engineering Manager",
      "description": "Memimpin tim rekayasa perangkat lunak dan arsitektur teknis.",
      "employees_count": 1,
      "created_at": "2026-12-28T03:00:00Z",
      "updated_at": "2026-12-28T03:00:00Z"
    }
  ]
}
```

#### `POST /api/positions`
Request Body:
```json
{
  "name": "QA Engineer",
  "description": "Menyusun test case dan memastikan kualitas produk."
}
```

Response `201 Created`:
```json
{
  "message": "Jabatan berhasil ditambahkan.",
  "data": {
    "id": 5,
    "name": "QA Engineer",
    "description": "Menyusun test case dan memastikan kualitas produk.",
    "created_at": "2027-01-04T02:25:00Z",
    "updated_at": "2027-01-04T02:25:00Z"
  }
}
```

#### `PUT /api/positions/{id}`
Request Body:
```json
{
  "name": "Senior QA Engineer",
  "description": "Memimpin pengujian otomatis dan manual."
}
```

Response `200 OK`:
```json
{
  "message": "Jabatan berhasil diperbarui.",
  "data": {
    "id": 5,
    "name": "Senior QA Engineer",
    "description": "Memimpin pengujian otomatis dan manual.",
    "created_at": "2027-01-04T02:25:00Z",
    "updated_at": "2027-01-04T02:30:00Z"
  }
}
```

#### `DELETE /api/positions/{id}`
Response `200 OK`:
```json
{
  "message": "Jabatan berhasil dihapus."
}
```

### 4.3 Employees

| Method | Endpoint | Auth | Role | Deskripsi |
| --- | --- | --- | --- | --- |
| `GET` | `/api/employees` | Bearer | `admin_hr`, `manager` | Daftar karyawan (manager: bawahan langsung) |
| `POST` | `/api/employees` | Bearer | `admin_hr` | Tambah karyawan beserta akun login & saldo cuti awal |
| `GET` | `/api/employees/{id}` | Bearer | `admin_hr`, `manager`, `employee` (diri sendiri) | Detail karyawan |
| `PUT` | `/api/employees/{id}` | Bearer | `admin_hr` | Update data karyawan & role |
| `DELETE` | `/api/employees/{id}` | Bearer | `admin_hr` | Nonaktifkan / hapus karyawan |

#### `GET /api/employees`
Query Params:
- `search` (opsional): cari nama, email, atau `employee_code`
- `division_id` (opsional): filter divisi
- `position_id` (opsional): filter jabatan
- `status` (opsional): `active` | `inactive` | `resigned`
- `per_page` (opsional, default `15`)

Response `200 OK`:
```json
{
  "data": [
    {
      "id": 3,
      "employee_code": "SKM-003",
      "user": {
        "id": 3,
        "name": "Budi Santoso",
        "email": "karyawan@sakma.test",
        "role": "employee"
      },
      "division": { "id": 1, "name": "Engineering" },
      "position": { "id": 3, "name": "Software Engineer" },
      "manager": {
        "id": 2,
        "employee_code": "SKM-002",
        "name": "Dimas Pratama"
      },
      "phone": "081200000003",
      "whatsapp_number": "6281200000003",
      "base_salary": "8500000.00",
      "join_date": "2026-06-01",
      "status": "active",
      "created_at": "2026-12-28T03:00:00Z",
      "updated_at": "2026-12-28T03:00:00Z"
    }
  ],
  "meta": {
    "current_page": 1,
    "per_page": 15,
    "total": 3,
    "last_page": 1
  }
}
```

#### `POST /api/employees`
Request Body:
```json
{
  "name": "Siti Rahma",
  "email": "siti.rahma@sakma.test",
  "password": "password123",
  "role": "employee",
  "division_id": 1,
  "position_id": 3,
  "manager_id": 2,
  "employee_code": "SKM-004",
  "phone": "081200000004",
  "whatsapp_number": "6281200000004",
  "base_salary": 9000000.00,
  "join_date": "2027-01-04",
  "status": "active"
}
```

Response `201 Created`:
```json
{
  "message": "Karyawan berhasil ditambahkan.",
  "data": {
    "id": 4,
    "employee_code": "SKM-004",
    "user": {
      "id": 4,
      "name": "Siti Rahma",
      "email": "siti.rahma@sakma.test",
      "role": "employee"
    },
    "division": { "id": 1, "name": "Engineering" },
    "position": { "id": 3, "name": "Software Engineer" },
    "manager": {
      "id": 2,
      "employee_code": "SKM-002",
      "name": "Dimas Pratama"
    },
    "phone": "081200000004",
    "whatsapp_number": "6281200000004",
    "base_salary": "9000000.00",
    "join_date": "2027-01-04",
    "status": "active",
    "created_at": "2027-01-04T03:00:00Z",
    "updated_at": "2027-01-04T03:00:00Z"
  }
}
```

#### `GET /api/employees/{id}`
Response `200 OK`: sama seperti struktur satu objek pada `data` di `POST /api/employees`.

Response `403 Forbidden` (jika `employee` mengakses karyawan lain):
```json
{
  "message": "Anda tidak memiliki akses untuk melihat data karyawan ini."
}
```

#### `PUT /api/employees/{id}`
Request Body (seluruh field bersifat parsial / opsional):
```json
{
  "name": "Siti Rahma Putri",
  "division_id": 1,
  "position_id": 3,
  "manager_id": 2,
  "phone": "081200000099",
  "base_salary": 9500000.00,
  "status": "active"
}
```

Response `200 OK`:
```json
{
  "message": "Data karyawan berhasil diperbarui.",
  "data": {
    "id": 4,
    "employee_code": "SKM-004",
    "user": {
      "id": 4,
      "name": "Siti Rahma Putri",
      "email": "siti.rahma@sakma.test",
      "role": "employee"
    },
    "division": { "id": 1, "name": "Engineering" },
    "position": { "id": 3, "name": "Software Engineer" },
    "manager": {
      "id": 2,
      "employee_code": "SKM-002",
      "name": "Dimas Pratama"
    },
    "phone": "081200000099",
    "whatsapp_number": "6281200000004",
    "base_salary": "9500000.00",
    "join_date": "2027-01-04",
    "status": "active",
    "created_at": "2027-01-04T03:00:00Z",
    "updated_at": "2027-01-04T03:10:00Z"
  }
}
```

#### `DELETE /api/employees/{id}`
Response `200 OK`:
```json
{
  "message": "Data karyawan berhasil dihapus."
}
```

---

## 5. Modul Attendances (Sprint 2)

| Method | Endpoint | Auth | Role | Deskripsi |
| --- | --- | --- | --- | --- |
| `POST` | `/api/attendances/clock-in` | Bearer | Semua | Clock-in harian dengan koordinat GPS (`lat`, `lng`) & validasi radius kantor |
| `POST` | `/api/attendances/clock-out` | Bearer | Semua | Clock-out harian dengan koordinat GPS |
| `GET` | `/api/attendances/today` | Bearer | Semua | Status absensi hari ini milik user yang login |
| `GET` | `/api/attendances` | Bearer | Semua | Riwayat & rekap absensi (scope sesuai role, filter `month`, `year`, `employee_id`, `status`) |

---

## 6. Modul Leave & Overtime (Sprint 3)

### Leave Types & Balances
| Method | Endpoint | Auth | Role | Deskripsi |
| --- | --- | --- | --- | --- |
| `GET` | `/api/leave-types` | Bearer | Semua | Daftar jenis cuti |
| `POST` | `/api/leave-types` | Bearer | `admin_hr` | Tambah jenis cuti |
| `PUT` | `/api/leave-types/{id}` | Bearer | `admin_hr` | Update jenis cuti |
| `GET` | `/api/leave-balances` | Bearer | Semua | Saldo cuti per tahun (default: user login; `admin_hr`/`manager` dapat filter `employee_id`) |

### Leave Requests
| Method | Endpoint | Auth | Role | Deskripsi |
| --- | --- | --- | --- | --- |
| `GET` | `/api/leave-requests` | Bearer | Semua | Daftar pengajuan cuti (scope sesuai role) |
| `POST` | `/api/leave-requests` | Bearer | Semua | Ajukan cuti baru |
| `GET` | `/api/leave-requests/calendar` | Bearer | Semua | Data kalender cuti tim |
| `GET` | `/api/leave-requests/{id}` | Bearer | Semua (scoped) | Detail pengajuan cuti |
| `POST` | `/api/leave-requests/{id}/approve` | Bearer | `manager`, `admin_hr` | Setujui cuti & kurangi `leave_balances` |
| `POST` | `/api/leave-requests/{id}/reject` | Bearer | `manager`, `admin_hr` | Tolak cuti dengan `rejection_reason` |

### Overtime Requests
| Method | Endpoint | Auth | Role | Deskripsi |
| --- | --- | --- | --- | --- |
| `GET` | `/api/overtime-requests` | Bearer | Semua | Daftar pengajuan lembur (scope sesuai role) |
| `POST` | `/api/overtime-requests` | Bearer | Semua | Ajukan lembur |
| `GET` | `/api/overtime-requests/{id}` | Bearer | Semua (scoped) | Detail pengajuan lembur |
| `POST` | `/api/overtime-requests/{id}/approve` | Bearer | `manager`, `admin_hr` | Setujui lembur |
| `POST` | `/api/overtime-requests/{id}/reject` | Bearer | `manager`, `admin_hr` | Tolak lembur |

---

## 7. Modul Reimbursements (Sprint 4)

| Method | Endpoint | Auth | Role | Deskripsi |
| --- | --- | --- | --- | --- |
| `GET` | `/api/reimbursements` | Bearer | Semua | Daftar klaim reimbursement (scope sesuai role) |
| `POST` | `/api/reimbursements` | Bearer | Semua | Ajukan reimbursement (`multipart/form-data` untuk upload struk) |
| `GET` | `/api/reimbursements/{id}` | Bearer | Semua (scoped) | Detail reimbursement |
| `POST` | `/api/reimbursements/{id}/approve` | Bearer | `manager`, `admin_hr` | Setujui reimbursement |
| `POST` | `/api/reimbursements/{id}/reject` | Bearer | `manager`, `admin_hr` | Tolak reimbursement |

---

## 8. Modul Payrolls (Sprint 4)

| Method | Endpoint | Auth | Role | Deskripsi |
| --- | --- | --- | --- | --- |
| `GET` | `/api/payrolls` | Bearer | Semua | Daftar payroll (employee: hanya `published` milik sendiri) |
| `POST` | `/api/payrolls/generate` | Bearer | `admin_hr` | Generate draft payroll bulanan (gaji pokok, tunjangan, lembur, PPh 21 TER, BPJS) |
| `GET` | `/api/payrolls/{id}` | Bearer | Semua (scoped) | Detail payroll beserta `payroll_items` |
| `POST` | `/api/payrolls/{id}/publish` | Bearer | `admin_hr` | Publish slip gaji agar bisa dilihat karyawan |
| `GET` | `/api/payrolls/{id}/pdf` | Bearer | Semua (scoped) | Unduh slip gaji dalam format PDF |

---

## 9. Modul AI Assistant (Sprint 2–4)

> **Aturan keamanan**: AI Assistant hanya boleh membaca dan memodifikasi data milik user terautentikasi (atau bawahan langsung untuk role `manager` saat melakukan approval).

| Method | Endpoint | Auth | Role | Deskripsi |
| --- | --- | --- | --- | --- |
| `GET` | `/api/ai/messages` | Bearer | Semua | Riwayat percakapan chat milik user (`channel=app` atau `whatsapp`) |
| `POST` | `/api/ai/chat` | Bearer | Semua | Kirim pesan ke AI Assistant (LLM + tool calling ke servis HRM internal) |
| `GET` | `/api/webhooks/whatsapp` | Public (Verify Token) | Meta WABA | Verifikasi webhook WhatsApp Cloud API |
| `POST` | `/api/webhooks/whatsapp` | Public (Signature) | Meta WABA | Menerima pesan masuk WhatsApp, cocokkan `whatsapp_number`, teruskan ke backend AI yang sama |

---

## 10. Modul Dashboard (Sprint 4)

| Method | Endpoint | Auth | Role | Deskripsi |
| --- | --- | --- | --- | --- |
| `GET` | `/api/dashboard/summary` | Bearer | Semua | Ringkasan metrik sesuai role (rekap absensi, cuti pending, jumlah karyawan) |
