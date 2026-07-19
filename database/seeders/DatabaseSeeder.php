<?php

namespace Database\Seeders;

use App\Models\News;
use App\Models\Post;
use App\Models\Product;
use App\Models\User;
use Database\Seeders\BookSeeder;
use Database\Seeders\PermissionSeeder;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        Product::factory(20)->create();
        Post::factory(20)->create();

        User::factory()->create([
            'name' => 'Test User',
            'email' => 'test@example.com',
        ]);


/// Use firstOrCreate instead of factory()->create() for fixed IDs
        $adminUser = User::firstOrCreate(
            ['id' => 1], // Check if this condition matches
            [            // If not found, create with these attributes
                'name' => 'Admin User',
                'email' => 'admin@example.com',
                'password' => bcrypt('password'), // Add a default password
            ]
        );

        // Generate 5 news articles attached specifically to your ID: 1 user
        News::factory()->count(5)->create([
            'author_id' => $adminUser->id,
        ]);

        // Generate 15 more random news articles with random unique authors
        News::factory()->count(15)->create();

 $this->call([
        BookSeeder::class,
    ]);

 $this->call([
            PermissionSeeder::class,
        ]);


    }
}
