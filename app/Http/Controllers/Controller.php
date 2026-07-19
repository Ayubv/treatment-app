<?php

namespace App\Http\Controllers;

use Illuminate\Foundation\Auth\Access\AuthorizesRequests;
use Illuminate\Foundation\Validation\ValidatesRequests;
use Illuminate\Routing\Controller as BaseController;
use Inertia\Inertia;
use Symfony\Component\HttpFoundation\Response;

abstract class Controller extends BaseController
{
    use AuthorizesRequests, ValidatesRequests;

    /**
     * Check permission and show custom 403 page.
     */
    protected function authorizePermission(string $permission): ?Response
    {
        if (! auth()->user()?->can($permission)) {
            return Inertia::render('errors/403')
                ->toResponse(request())
                ->setStatusCode(403);
        }

        return null;
    }



    
}