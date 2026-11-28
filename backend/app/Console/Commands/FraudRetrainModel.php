<?php

namespace App\Console\Commands;

use Illuminate\Console\Attributes\Description;
use Illuminate\Console\Attributes\Signature;
use Illuminate\Console\Command;

class FraudRetrainModel extends Command
{
    protected $signature = 'fraud:retrain-model';
    protected $description = 'Simulate AI model retraining using recent transaction data';

    public function handle()
    {
        $this->info('Starting AI model retraining session...');
        
        // 1. Fetch transactions (simulated)
        $txCount = \App\Models\Transaction::where('created_at', '>=', now()->subDays(30))->count();
        if ($txCount === 0) {
            $txCount = 20500; // fallback if no data
        }

        // 2. Log training start
        $log = \App\Models\ModelTrainingLog::create([
            'triggered_at' => now(),
            'records_used' => $txCount,
            'status' => 'Running'
        ]);

        // 3. Sleep to simulate ML training
        sleep(3);

        // 4. Complete
        $log->update([
            'status' => 'Completed',
            'duration_seconds' => 3
        ]);

        $this->info('Model successfully retrained with ' . $txCount . ' records.');
    }
}
