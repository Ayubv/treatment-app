<?php

namespace App\Http\Controllers;

use App\Models\Contact;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ContactController extends Controller
{

    public function index()

    {
        if ($response = $this->authorizePermission('contacts.view')) {
            return $response;
        }


        return Inertia::render('contacts/index', [
            'contacts' => Contact::latest()->paginate(10),
        ]);
    }




    public function store(Request $request)
    {
        $validated = $request->validate([
            'name'    => ['required', 'string', 'max:255'],
            'email'   => ['required', 'email', 'max:255'],
            'message' => ['required', 'string'],
        ]);

        Contact::create($validated);

        return back()->with('success', 'Your message has been sent successfully.');
    }
}
