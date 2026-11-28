<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Transaction extends Model
{
    protected $fillable = [
        'user_id',
        'amount',
        'merchant',
        'category',
        'transaction_region',
        'risk_level',
        'fraud_score',
        'risk_indicators',
        'status',
        'geo_mismatch',
    ];

    protected $casts = [
        'risk_indicators' => 'array',
        'geo_mismatch' => 'boolean',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
