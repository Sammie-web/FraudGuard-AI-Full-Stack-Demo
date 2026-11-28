<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\FraudAlert;
use App\Models\ModelTrainingLog;

class AdminController extends Controller
{
    public function alerts() {
        $alerts = FraudAlert::with('transaction')
            ->where('status', 'Pending')
            ->orderBy('created_at', 'desc')
            ->get();
            
        // Sort effectively critical first
        $sorted = $alerts->sortBy(function($a) {
            return $a->risk_level === 'Critical' ? 0 : 1;
        })->values()->all();

        return response()->json($sorted);
    }

    public function resolveAlert($id) {
        $alert = FraudAlert::findOrFail($id);
        $alert->status = 'Resolved';
        $alert->resolved_at = now();
        $alert->save();
        return response()->json(['success' => true]);
    }

    public function trainingLogs() {
        $logs = ModelTrainingLog::orderBy('created_at', 'desc')->take(5)->get();
        return response()->json($logs);
    }
}
