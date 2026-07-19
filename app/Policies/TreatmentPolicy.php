<?php

namespace App\Policies;

use App\Models\Treatment;
use App\Models\User;

class TreatmentPolicy
{
    /**
     * View all treatments.
     */
    public function viewAny(User $user): bool
    {
        return $user->can('treatments.view');
    }

    /**
     * View a treatment.
     */
    public function view(User $user, Treatment $treatment): bool
    {
        return $user->can('treatments.view');
    }

    /**
     * Create a treatment.
     */
    public function create(User $user): bool
    {
        return $user->can('treatments.create');
    }

    /**
     * Update a treatment.
     */
    public function update(User $user, Treatment $treatment): bool
    {
        return $user->can('treatments.edit');
    }

    /**
     * Delete a treatment.
     */
    public function delete(User $user, Treatment $treatment): bool
    {
        return $user->can('treatments.delete');
    }

    /**
     * Restore a treatment.
     */
    public function restore(User $user, Treatment $treatment): bool
    {
        return false;
    }

    /**
     * Permanently delete a treatment.
     */
    public function forceDelete(User $user, Treatment $treatment): bool
    {
        return false;
    }
}