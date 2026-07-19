<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\PermissionRegistrar;

class PermissionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        app()[PermissionRegistrar::class]->forgetCachedPermissions();

        $permissions = [

            // Dashboard
            'dashboard.view',

            // Users
            'users.view',
            'users.create',
            'users.edit',
            'users.delete',

            // Roles
            'roles.view',
            'roles.create',
            'roles.edit',
            'roles.delete',

            // Permissions
            'permissions.view',
            'permissions.create',
            'permissions.edit',
            'permissions.delete',

            // Categories
            'categories.view',
            'categories.create',
            'categories.edit',
            'categories.delete',

            // Products
            'products.view',
            'products.create',
            'products.edit',
            'products.delete',

            // Posts
            'posts.view',
            'posts.create',
            'posts.edit',
            'posts.delete',

            // News
            'news.view',
            'news.create',
            'news.edit',
            'news.delete',

            // Treatments
            'treatments.view',
            'treatments.create',
            'treatments.edit',
            'treatments.delete',
        ];
        // Delete permissions not in the seeder
        app()[PermissionRegistrar::class]->forgetCachedPermissions();
        Permission::whereNotIn('name', $permissions)->delete();
        foreach ($permissions as $permission) {
            Permission::firstOrCreate([
                'name' => $permission,
                'guard_name' => 'web',
            ]);
        }

        app()[PermissionRegistrar::class]->forgetCachedPermissions();
    }
}
