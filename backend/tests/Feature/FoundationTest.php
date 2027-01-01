<?php

namespace Tests\Feature;

use App\Models\Division;
use App\Models\Employee;
use App\Models\LeaveBalance;
use App\Models\LeaveType;
use App\Models\Position;
use App\Models\User;
use Database\Seeders\DatabaseSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class FoundationTest extends TestCase
{
    use RefreshDatabase;

    public function test_health_endpoint_returns_ok(): void
    {
        $response = $this->getJson('/api/health');

        $response->assertOk()
            ->assertExactJson([
                'status' => 'ok',
                'service' => 'hrm-backend',
            ]);
    }

    public function test_database_seeder_populates_dummy_hrm_data(): void
    {
        $this->seed(DatabaseSeeder::class);

        $this->assertSame(3, Division::count());
        $this->assertSame(4, Position::count());
        $this->assertSame(3, User::count());
        $this->assertSame(3, Employee::count());
        $this->assertSame(3, LeaveType::count());
        $this->assertSame(9, LeaveBalance::where('year', 2027)->count());

        $admin = User::where('email', 'admin@sakma.test')->firstOrFail();
        $manager = User::where('email', 'manager@sakma.test')->firstOrFail();
        $employee = User::where('email', 'karyawan@sakma.test')->firstOrFail();

        $this->assertSame('admin_hr', $admin->role);
        $this->assertSame('manager', $manager->role);
        $this->assertSame('employee', $employee->role);
        $this->assertSame($manager->employee->id, $employee->employee->manager_id);
    }
}
