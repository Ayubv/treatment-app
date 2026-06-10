<?php

use App\Models\Category;

test('can list categories', function () {
    Category::factory(5)->create();

    $response = $this->get('/categories');

    $response->assertStatus(200);
    $response->assertViewHas('categories');
});

test('can view create category page', function () {
    $response = $this->get('/categories/create');

    $response->assertStatus(200);
});

test('can create a category', function () {
    $data = [
        'name' => 'Electronics',
        'slug' => 'electronics',
        'description' => 'Electronic products',
        'color' => '#3B82F6',
    ];

    $response = $this->post('/categories', $data);

    $response->assertRedirect();
    assertDatabaseHas('categories', [
        'name' => 'Electronics',
        'slug' => 'electronics',
    ]);
});

test('cannot create category without required fields', function () {
    $response = $this->post('/categories', []);

    $response->assertSessionHasErrors(['name', 'slug', 'color']);
});

test('cannot create category with duplicate slug', function () {
    Category::create([
        'name' => 'Electronics',
        'slug' => 'electronics',
        'color' => '#3B82F6',
    ]);

    $response = $this->post('/categories', [
        'name' => 'Other',
        'slug' => 'electronics',
        'color' => '#3B82F6',
    ]);

    $response->assertSessionHasErrors('slug');
});

test('can view a category', function () {
    $category = Category::factory()->create();

    $response = $this->get("/categories/{$category->id}");

    $response->assertStatus(200);
    $response->assertViewHas('category', $category);
});

test('can view edit category page', function () {
    $category = Category::factory()->create();

    $response = $this->get("/categories/{$category->id}/edit");

    $response->assertStatus(200);
    $response->assertViewHas('category', $category);
});

test('can update a category', function () {
    $category = Category::factory()->create();

    $response = $this->patch("/categories/{$category->id}", [
        'name' => 'Updated Name',
        'slug' => 'updated-name',
        'description' => 'Updated description',
        'color' => '#EF4444',
    ]);

    $response->assertRedirect();
    assertDatabaseHas('categories', [
        'id' => $category->id,
        'name' => 'Updated Name',
        'color' => '#EF4444',
    ]);
});

test('can delete a category', function () {
    $category = Category::factory()->create();

    $response = $this->delete("/categories/{$category->id}");

    $response->assertRedirect();
    assertModelMissing($category);
});
