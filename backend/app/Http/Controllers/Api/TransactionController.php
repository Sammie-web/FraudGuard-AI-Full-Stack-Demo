<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Transaction;

class TransactionController extends Controller
{
    public function index(Request $request) {
        $query = Transaction::orderBy('created_at', 'desc');
        if ($request->has('search') && $request->search != '') {
            $s = $request->search;
            $query->where('merchant', 'like', "%$s%");
        }
        return response()->json($query->paginate(10));
    }

    public function live() {
        // Return 5 most recent
        $txs = Transaction::orderBy('created_at', 'desc')->take(5)->get();
        return response()->json($txs);
    }

    public function show($id) {
        $tx = Transaction::findOrFail($id);
        return response()->json($tx);
    }

    public function checkGeoAnomaly(Request $request) {
        $user = $request->user();
        $txRegion = $request->transaction_region;
        if ($txRegion && $user->home_region !== $txRegion) {
            return response()->json(['geo_mismatch' => true, 'risk_level' => 'Critical']);
        }
        return response()->json(['geo_mismatch' => false]);
    }
}
