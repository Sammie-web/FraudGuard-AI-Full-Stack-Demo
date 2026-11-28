<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Transaction;
use Carbon\Carbon;

class AnalyticsController extends Controller
{
    public function dashboardStats() {
        // Simple aggregate for today
        $todayTxs = Transaction::all(); // Simplified for demo to use all seeded data since last 30 days
        $totalVol = $todayTxs->sum('amount');
        $fraudCount = $todayTxs->whereIn('risk_level', ['High', 'Critical'])->count();
        $fraudRate = count($todayTxs) > 0 ? $fraudCount / count($todayTxs) : 0;
        return response()->json([
            'todayVolume' => $totalVol,
            'todayTransactions' => count($todayTxs),
            'fraudRate' => number_format($fraudRate, 4),
            'blockedTransactions' => $todayTxs->where('status', 'Blocked')->count(),
        ]);
    }

    public function forecast() {
        $forecast = [];
        $start = Carbon::now()->startOfHour();
        for ($i=0; $i<24; $i++) {
            $forecast[] = [
                'hour' => $start->copy()->addHours($i)->format('H:i'),
                'predicted_volume' => rand(1500, 5000),
                'predicted_fraud_rate' => rand(1, 15) / 100, // float
            ];
        }
        return response()->json($forecast);
    }

    public function riskDistribution() {
        $dist = Transaction::selectRaw('risk_level as x, count(*) as count')->groupBy('risk_level')->get();
        $formatted = [];
        foreach ($dist as $d) {
            $formatted[] = ['riskLevel' => strtolower($d->x), 'count' => $d->count];
        }
        return response()->json($formatted);
    }
}
