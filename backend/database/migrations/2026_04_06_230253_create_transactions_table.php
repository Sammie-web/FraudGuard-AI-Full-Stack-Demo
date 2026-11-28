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
        Schema::create('transactions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->decimal('amount', 10, 2);
            $table->string('merchant');
            $table->string('category');
            $table->string('transaction_region');
            $table->enum('risk_level', ['Low', 'Medium', 'High', 'Critical'])->default('Low');
            $table->integer('fraud_score')->default(0);
            $table->json('risk_indicators')->nullable();
            $table->enum('status', ['Approved', 'Flagged', 'Blocked', 'Pending'])->default('Pending');
            $table->boolean('geo_mismatch')->default(false);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('transactions');
    }
};
