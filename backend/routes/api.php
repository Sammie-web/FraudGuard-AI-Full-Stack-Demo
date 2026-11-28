<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\TransactionController;
use App\Http\Controllers\Api\AnalyticsController;
use App\Http\Controllers\Api\AdminController;

Route::post('/login', [AuthController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/dashboard/stats', [AnalyticsController::class, 'dashboardStats']);
    
    Route::get('/transactions', [TransactionController::class, 'index']);
    Route::get('/transactions/live', [TransactionController::class, 'live']);
    Route::get('/transactions/{id}', [TransactionController::class, 'show']);
    
    Route::post('/check-geo-anomaly', [TransactionController::class, 'checkGeoAnomaly']);
    Route::post('/verify-2fa', [AuthController::class, 'verify2fa']);
    
    Route::get('/analytics/forecast', [AnalyticsController::class, 'forecast']);
    Route::get('/analytics/risk-distribution', [AnalyticsController::class, 'riskDistribution']);
    
    Route::get('/admin/alerts', [AdminController::class, 'alerts']);
    Route::patch('/admin/alerts/{id}/resolve', [AdminController::class, 'resolveAlert']);
    Route::get('/admin/training-logs', [AdminController::class, 'trainingLogs']);
});
