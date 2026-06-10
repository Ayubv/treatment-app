<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('treatment_books', function (Blueprint $table) {
            $table->id();
          


            $table->foreignId('disease_id')
                ->constrained()
                ->cascadeOnDelete();

            $table->string('medicine_name');

            $table->text('dosage')->nullable();

            $table->text('duration')->nullable();

            $table->text('instruction')->nullable();

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('treatment_books');
    }
};