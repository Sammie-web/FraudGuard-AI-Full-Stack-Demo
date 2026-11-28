<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ModelTrainingLog extends Model
{
    protected $fillable = [
        'triggered_at',
        'records_used',
        'status',
        'duration_seconds',
    ];

    protected $casts = [
        'triggered_at' => 'datetime',
    ];
}
