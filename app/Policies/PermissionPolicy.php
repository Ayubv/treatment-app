<?php

namespace App\Policies;

use App\Models\User;
use Spatie\Permission\Models\Permission;

class PermissionPolicy
{
    /**
     * Display all permissions.
     */
    public function viewAny(User $user): bool
    {
        return $user->can('permissions.view');
    }

    /**
     * Display a permission.
     */
    public function view(User $user, Permission $permission): bool
    {
        return $user->can('permissions.view');
    }

    /**
     * Show create form & store permission.
     */
    public function create(User $user): bool
    {
        return $user->can('permissions.create');
    }

    /**
     * Show edit form & update permission.
     */
    public function update(User $user, Permission $permission): bool
    {
        return $user->can('permissions.edit');
    }

    /**
     * Delete permission.
     */
    public function delete(User $user, Permission $permission): bool
    {
        return $user->can('permissions.delete');
    }
}