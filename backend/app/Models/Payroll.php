<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Payroll extends Model
{
    use HasFactory;

    protected $fillable = [
        'employee_id',
        'period_month',
        'period_year',
        'base_salary',
        'total_allowance',
        'total_overtime',
        'total_deduction',
        'pph21_ter',
        'bpjs_amount',
        'net_salary',
        'status',
        'generated_at',
    ];

    protected function casts(): array
    {
        return [
            'period_month' => 'integer',
            'period_year' => 'integer',
            'base_salary' => 'decimal:2',
            'total_allowance' => 'decimal:2',
            'total_overtime' => 'decimal:2',
            'total_deduction' => 'decimal:2',
            'pph21_ter' => 'decimal:2',
            'bpjs_amount' => 'decimal:2',
            'net_salary' => 'decimal:2',
            'generated_at' => 'datetime',
        ];
    }

    public function employee(): BelongsTo
    {
        return $this->belongsTo(Employee::class);
    }

    public function items(): HasMany
    {
        return $this->hasMany(PayrollItem::class);
    }
}
