<?php

namespace App\Policies;

use App\Models\User;
use Spatie\Permission\Models\Role;

class RolePolicy
{
    /**
     * Display all roles.
     */
    public function viewAny(User $user): bool
    {
        return $user->can('roles.view');
    }

    /**
     * Display single role.
     */
    public function view(User $user, Role $role): bool
    {
        return $user->can('roles.view');
    }

    /**
     * Show create form & store role.
     */
    public function create(User $user): bool
    {
        return $user->can('roles.create');
    }

    /**
     * Show edit form & update role.
     */
    public function update(User $user, Role $role): bool
    {
        return $user->can('roles.edit');
    }

    /**
     * Delete role.
     */
    public function delete(User $user, Role $role): bool
    {
        return $user->can('roles.delete');
    }
}