<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('treatments', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->string('name');
            $table->integer('age');
            $table->string('disease_name');
            $table->string('treatment_dosage');
            $table->decimal('temperature', 5, 2);
            $table->enum('gender', ['male', 'female']);
            $table->text('disease_description')->nullable();
            $table->string('cattle_breed');
            $table->text('symptom');
            $table->decimal('weight', 8, 2);
            $table->timestamps();

            $table->index('created_at');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('treatments');
    }
};
