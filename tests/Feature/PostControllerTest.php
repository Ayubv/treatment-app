<?php

use App\Models\Post;
use App\Models\User;

describe('Post API', function () {
    beforeEach(function () {
        $this->user = User::factory()->create();
    });

    test('can list all posts', function () {
        Post::factory()->count(3)->create();

        $response = $this->getJson('/api/posts');

        $response->assertStatus(200)
            ->assertJsonStructure([
                'data' => [
                    '*' => ['id', 'user_id', 'title', 'content', 'created_at', 'updated_at'],
                ],
            ]);
    });

    test('can create a post', function () {
        $response = $this->postJson('/api/posts', [
            'user_id' => $this->user->id,
            'title' => 'Test Post',
            'content' => 'This is test content',
        ]);

        $response->assertStatus(201)
            ->assertJsonPath('data.title', 'Test Post')
            ->assertJsonPath('data.content', 'This is test content');

        $this->assertDatabaseHas('posts', [
            'title' => 'Test Post',
        ]);
    });

    test('can view a post', function () {
        $post = Post::factory()->create();

        $response = $this->getJson("/api/posts/{$post->id}");

        $response->assertStatus(200)
            ->assertJsonPath('data.id', $post->id)
            ->assertJsonPath('data.title', $post->title);
    });

    test('can update a post', function () {
        $post = Post::factory()->create();

        $response = $this->putJson("/api/posts/{$post->id}", [
            'title' => 'Updated Title',
            'content' => 'Updated content',
        ]);

        $response->assertStatus(200)
            ->assertJsonPath('data.title', 'Updated Title');

        $this->assertDatabaseHas('posts', [
            'id' => $post->id,
            'title' => 'Updated Title',
        ]);
    });

    test('can delete a post', function () {
        $post = Post::factory()->create();

        $response = $this->deleteJson("/api/posts/{$post->id}");

        $response->assertStatus(204);

        $this->assertDatabaseMissing('posts', [
            'id' => $post->id,
        ]);
    });

    test('validates required fields on creation', function () {
        $response = $this->postJson('/api/posts', []);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['user_id', 'title', 'content']);
    });
});
