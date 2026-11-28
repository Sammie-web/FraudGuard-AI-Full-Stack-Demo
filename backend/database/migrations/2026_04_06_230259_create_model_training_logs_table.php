<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('model_training_logs', function (Blueprint $table) {
            $table->id();
            $table->timestamp('triggered_at');
            $table->integer('records_used');
            $table->enum('status', ['Running', 'Completed', 'Failed'])->default('Running');
            $table->integer('duration_seconds')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('model_training_logs');
    }
};
