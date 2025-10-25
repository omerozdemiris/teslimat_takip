<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('delivers', function (Blueprint $table) {
            $table->id();
            $table->foreignId('company_id')->constrained()->onDelete('cascade');
            $table->foreignId('driver_id')->constrained()->onDelete('cascade');
            $table->integer('total_product_count')->default(0);
            $table->integer('scanned')->default(0); // 0: not scanned, 1: scanned
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('delivers');
    }
};
