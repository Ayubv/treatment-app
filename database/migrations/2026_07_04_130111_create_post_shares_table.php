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
        Schema::create('post_shares', function (Blueprint $table) {

            $table->id();

            // User who shared
            $table->foreignId('user_id')
                ->constrained()
                ->cascadeOnDelete();

            // Original post (nullable because nested shares won't always point directly to a post)
            $table->foreignId('post_id')
                ->nullable()
                ->constrained()
                ->nullOnDelete();

            // Parent shared post (Facebook nested share)
            $table->foreignId('parent_share_id')
                ->nullable()
                ->constrained('post_shares')
                ->nullOnDelete();

            // User message
            $table->text('message')->nullable();

            // Share destination
            $table->enum('share_type', [
                'timeline',
                'group',
                'page',
                'message',
            ])->default('timeline');

            // Number of times this shared post has been shared
            $table->unsignedInteger('shares_count')->default(0);

            $table->timestamps();

            $table->index('post_id');
            $table->index('parent_share_id');
            $table->index('user_id');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('post_shares');
    }
};