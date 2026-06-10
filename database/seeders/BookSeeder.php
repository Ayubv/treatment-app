<?php

namespace Database\Seeders;

use App\Models\Book;
use Illuminate\Database\Seeder;

class BookSeeder extends Seeder
{
    public function run(): void
    {
        $books = [

            [
                'title' => 'Laravel 13 Mastery',
                'slug' => 'laravel-13-mastery',
                'author' => 'Taylor Otwell',
                'isbn' => '978100000001',
                'description' => 'Complete guide to Laravel 13 development.',
                'price' => 29.99,
                'pages' => 450,
                'status' => 'published',
                'published_date' => '2026-01-10',
            ],

            [
                'title' => 'React Complete Guide',
                'slug' => 'react-complete-guide',
                'author' => 'Maximilian Schwarzmuller',
                'isbn' => '978100000002',
                'description' => 'Learn React from beginner to advanced.',
                'price' => 34.99,
                'pages' => 520,
                'status' => 'published',
                'published_date' => '2026-02-15',
            ],

            [
                'title' => 'PHP Modern Development',
                'slug' => 'php-modern-development',
                'author' => 'Brent Roose',
                'isbn' => '978100000003',
                'description' => 'Modern PHP architecture and best practices.',
                'price' => 24.99,
                'pages' => 380,
                'status' => 'published',
                'published_date' => '2026-03-01',
            ],

            [
                'title' => 'JavaScript Essentials',
                'slug' => 'javascript-essentials',
                'author' => 'Kyle Simpson',
                'isbn' => '978100000004',
                'description' => 'Master JavaScript fundamentals.',
                'price' => 19.99,
                'pages' => 300,
                'status' => 'published',
                'published_date' => '2026-01-20',
            ],

            [
                'title' => 'Advanced TypeScript',
                'slug' => 'advanced-typescript',
                'author' => 'Basarat Ali Syed',
                'isbn' => '978100000005',
                'description' => 'Deep dive into TypeScript.',
                'price' => 27.99,
                'pages' => 410,
                'status' => 'published',
                'published_date' => '2026-02-05',
            ],

            [
                'title' => 'Docker for Developers',
                'slug' => 'docker-for-developers',
                'author' => 'Nigel Poulton',
                'isbn' => '978100000006',
                'description' => 'Containerization and Docker workflows.',
                'price' => 22.99,
                'pages' => 290,
                'status' => 'published',
                'published_date' => '2026-04-01',
            ],

            [
                'title' => 'Clean Code',
                'slug' => 'clean-code',
                'author' => 'Robert C. Martin',
                'isbn' => '978100000007',
                'description' => 'Guide to writing clean and maintainable code.',
                'price' => 39.99,
                'pages' => 464,
                'status' => 'published',
                'published_date' => '2026-03-15',
            ],

            [
                'title' => 'Design Patterns',
                'slug' => 'design-patterns',
                'author' => 'Erich Gamma',
                'isbn' => '978100000008',
                'description' => 'Reusable object-oriented software patterns.',
                'price' => 44.99,
                'pages' => 395,
                'status' => 'published',
                'published_date' => '2026-01-05',
            ],

            [
                'title' => 'API Development with Laravel',
                'slug' => 'api-development-with-laravel',
                'author' => 'Mohamed Said',
                'isbn' => '978100000009',
                'description' => 'Build scalable REST and JSON APIs.',
                'price' => 31.99,
                'pages' => 350,
                'status' => 'published',
                'published_date' => '2026-05-01',
            ],

            [
                'title' => 'Database Design Fundamentals',
                'slug' => 'database-design-fundamentals',
                'author' => 'Martin Fowler',
                'isbn' => '978100000010',
                'description' => 'Learn relational database design principles.',
                'price' => 26.99,
                'pages' => 320,
                'status' => 'published',
                'published_date' => '2026-02-28',
            ],

        ];

        foreach ($books as $book) {
            Book::updateOrCreate(
                ['slug' => $book['slug']],
                $book
            );
        }
    }
}