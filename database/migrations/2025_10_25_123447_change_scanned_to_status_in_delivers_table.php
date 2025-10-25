<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('delivers', function (Blueprint $table) {
            $table->integer('status')->default(0)->after('total_product_count');
            // 0: yola çıktı, 1: admin tarafından onaylandı
        });

        // Mevcut scanned verilerini status'a taşı
        DB::statement('UPDATE delivers SET status = scanned');

        Schema::table('delivers', function (Blueprint $table) {
            $table->dropColumn('scanned');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('delivers', function (Blueprint $table) {
            $table->integer('scanned')->default(0)->after('total_product_count');
        });

        DB::statement('UPDATE delivers SET scanned = status');

        Schema::table('delivers', function (Blueprint $table) {
            $table->dropColumn('status');
        });
    }
};
