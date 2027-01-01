<?php

namespace Database\Seeders;

use App\Models\Division;
use App\Models\Employee;
use App\Models\LeaveBalance;
use App\Models\LeaveType;
use App\Models\Position;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database with 100% dummy data.
     */
    public function run(): void
    {
        $divisions = [
            'Engineering' => 'Pengembangan perangkat lunak dan infrastruktur teknologi.',
            'Human Resources' => 'Pengelolaan SDM, rekrutmen, administrasi, dan payroll.',
            'Marketing' => 'Strategi pemasaran, branding, dan komunikasi eksternal.',
        ];

        $divisionModels = [];
        foreach ($divisions as $name => $description) {
            $divisionModels[$name] = Division::updateOrCreate(
                ['name' => $name],
                ['description' => $description]
            );
        }

        $positions = [
            'HR Manager' => 'Memimpin operasional sumber daya manusia dan payroll.',
            'Engineering Manager' => 'Memimpin tim rekayasa perangkat lunak dan arsitektur teknis.',
            'Software Engineer' => 'Mengembangkan dan memelihara fitur aplikasi backend maupun frontend.',
            'Staff HR' => 'Membantu administrasi karyawan, absensi, cuti, dan dokumentasi HR.',
        ];

        $positionModels = [];
        foreach ($positions as $name => $description) {
            $positionModels[$name] = Position::updateOrCreate(
                ['name' => $name],
                ['description' => $description]
            );
        }

        $defaultPassword = Hash::make('password123');

        $adminUser = User::updateOrCreate(
            ['email' => 'admin@sakma.test'],
            [
                'name' => 'Rina Wijaya',
                'password' => $defaultPassword,
                'role' => 'admin_hr',
                'email_verified_at' => now(),
            ]
        );

        $managerUser = User::updateOrCreate(
            ['email' => 'manager@sakma.test'],
            [
                'name' => 'Dimas Pratama',
                'password' => $defaultPassword,
                'role' => 'manager',
                'email_verified_at' => now(),
            ]
        );

        $employeeUser = User::updateOrCreate(
            ['email' => 'karyawan@sakma.test'],
            [
                'name' => 'Budi Santoso',
                'password' => $defaultPassword,
                'role' => 'employee',
                'email_verified_at' => now(),
            ]
        );

        $adminEmployee = Employee::updateOrCreate(
            ['user_id' => $adminUser->id],
            [
                'division_id' => $divisionModels['Human Resources']->id,
                'position_id' => $positionModels['HR Manager']->id,
                'manager_id' => null,
                'employee_code' => 'SKM-001',
                'phone' => '081200000001',
                'whatsapp_number' => '6281200000001',
                'base_salary' => 15000000.00,
                'join_date' => '2026-01-05',
                'status' => 'active',
            ]
        );

        $managerEmployee = Employee::updateOrCreate(
            ['user_id' => $managerUser->id],
            [
                'division_id' => $divisionModels['Engineering']->id,
                'position_id' => $positionModels['Engineering Manager']->id,
                'manager_id' => null,
                'employee_code' => 'SKM-002',
                'phone' => '081200000002',
                'whatsapp_number' => '6281200000002',
                'base_salary' => 18000000.00,
                'join_date' => '2026-02-01',
                'status' => 'active',
            ]
        );

        $regularEmployee = Employee::updateOrCreate(
            ['user_id' => $employeeUser->id],
            [
                'division_id' => $divisionModels['Engineering']->id,
                'position_id' => $positionModels['Software Engineer']->id,
                'manager_id' => $managerEmployee->id,
                'employee_code' => 'SKM-003',
                'phone' => '081200000003',
                'whatsapp_number' => '6281200000003',
                'base_salary' => 8500000.00,
                'join_date' => '2026-06-01',
                'status' => 'active',
            ]
        );

        $leaveTypes = [
            ['name' => 'Cuti Tahunan', 'default_quota' => 12, 'is_paid' => true],
            ['name' => 'Cuti Sakit', 'default_quota' => 14, 'is_paid' => true],
            ['name' => 'Cuti Menikah', 'default_quota' => 3, 'is_paid' => true],
        ];

        $leaveTypeModels = [];
        foreach ($leaveTypes as $leaveType) {
            $leaveTypeModels[] = LeaveType::updateOrCreate(
                ['name' => $leaveType['name']],
                [
                    'default_quota' => $leaveType['default_quota'],
                    'is_paid' => $leaveType['is_paid'],
                ]
            );
        }

        $seededEmployees = [$adminEmployee, $managerEmployee, $regularEmployee];
        foreach ($seededEmployees as $employee) {
            foreach ($leaveTypeModels as $leaveType) {
                LeaveBalance::updateOrCreate(
                    [
                        'employee_id' => $employee->id,
                        'leave_type_id' => $leaveType->id,
                        'year' => 2027,
                    ],
                    [
                        'total_quota' => $leaveType->default_quota,
                        'used_quota' => 0,
                        'remaining_quota' => $leaveType->default_quota,
                    ]
                );
            }
        }
    }
}
