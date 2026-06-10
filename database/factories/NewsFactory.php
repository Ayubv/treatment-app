<?php

namespace Database\Factories;

use App\Models\News;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str; // <--- Ensure this is exactly right

class NewsFactory extends Factory
{
    protected $model = News::class;

    public function definition(): array
    {
        $title = $this->faker->sentence(6);

        return [
            'title'        => $title,
            'slug'         => Str::slug($title), // Now this will work perfectly
            'content'      => $this->faker->paragraphs(3, true),
            'status'       => $this->faker->randomElement(['draft', 'published', 'archived']),
            'published_at' => $this->faker->dateTimeBetween('-1 month', 'now'),
            'author_id'    => User::factory(), 
        ];
    }
}