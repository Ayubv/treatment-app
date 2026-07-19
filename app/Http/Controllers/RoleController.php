<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

class RoleController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {

       if ($response = $this->authorizePermission('roles.view')) {
        return $response;
    }

        return Inertia::render('roles/index', [
            'roles' => Role::with('permissions')
                ->orderBy('id')
                ->get(),
        ]);
    }
    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {

        $this->authorize('viewAny', Role::class);
        return Inertia::render('roles/create', [
            'permissions' => Permission::orderBy('name')->get(),
        ]);
    }

    /**
     * Store a newly created resource.
     */
    public function store(Request $request)
    {

        $this->authorize('viewAny', Role::class);
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255', 'unique:roles,name'],
            'permissions' => ['nullable', 'array'],
            'permissions.*' => ['exists:permissions,id'],
        ]);

        $role = Role::create([
            'name' => strtolower($validated['name']),
        ]);

        if (!empty($validated['permissions'])) {
            $role->syncPermissions($validated['permissions']);
        }

        return redirect()
            ->route('roles.index')
            ->with('success', 'Role created successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Role $role)
    {

        $this->authorize('viewAny', Role::class);
        return Inertia::render('roles/show', [
            'role' => $role,
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Role $role)
    {

        $this->authorize('viewAny', Role::class);
        return Inertia::render('roles/edit', [
            'role' => $role->load('permissions'),
            'permissions' => Permission::orderBy('name')->get(['id', 'name']),
        ]);
    }

    /**
     * Update the specified resource.
     */
    public function update(Request $request, Role $role)
    {

        $this->authorize('viewAny', Role::class);
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255', 'unique:roles,name,' . $role->id],
            'permissions' => ['nullable', 'array'],
            'permissions.*' => ['exists:permissions,id'],
        ]);

        $role->update([
            'name' => strtolower($validated['name']),
        ]);

        $role->syncPermissions($validated['permissions'] ?? []);

        return to_route('roles.index')
            ->with('success', 'Role updated successfully.');
    }

    /**
     * Remove the specified resource.
     */
    public function destroy(Role $role)
    {
        $this->authorize('viewAny', Role::class);

        $role->delete();

        return redirect()
            ->route('roles.index')
            ->with('success', 'Role deleted successfully.');
    }
}
