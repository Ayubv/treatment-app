<?php

namespace App\Http\Controllers;

use App\Models\Post;
use App\Models\PostMedia;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class PostMediaController extends Controller
{
    /**
     * Display all media for a post.
     */
    public function index(Post $post)
    {
        return response()->json(
            $post->media()->latest()->get()
        );
    }

    /**
     * Upload media.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'post_id' => ['required', 'exists:posts,id'],
            'files' => ['required', 'array'],
            'files.*' => [
                'file',
                'max:51200', // 50 MB
                'mimes:jpg,jpeg,png,webp,gif,mp4,mov,avi,pdf,doc,docx'
            ],
        ]);

        foreach ($request->file('files') as $file) {

            $extension = strtolower($file->getClientOriginalExtension());

            $type = match ($extension) {
                'jpg', 'jpeg', 'png', 'gif', 'webp' => 'image',
                'mp4', 'mov', 'avi' => 'video',
                'pdf', 'doc', 'docx' => 'document',
                default => 'image',
            };

            $path = $file->store('posts', 'public');

            PostMedia::create([
                'post_id'       => $validated['post_id'],
                'type'          => $type,
                'file'          => $path,
                'original_name' => $file->getClientOriginalName(),
                'size'          => $file->getSize(),
                'mime_type'     => $file->getMimeType(),
            ]);
        }

        return back()->with('success', 'Media uploaded successfully.');
    }

    /**
     * Display a single media.
     */
    public function show(PostMedia $postMedia)
    {
        return response()->json($postMedia);
    }

    /**
     * Not used.
     */
    public function create()
    {
        abort(404);
    }

    /**
     * Not used.
     */
    public function edit(PostMedia $postMedia)
    {
        abort(404);
    }

    /**
     * Update media.
     */
    public function update(Request $request, PostMedia $postMedia)
    {
        $validated = $request->validate([
            'sort_order' => ['nullable', 'integer'],
        ]);

        $postMedia->update($validated);

        return back()->with('success', 'Media updated successfully.');
    }

    /**
     * Delete media.
     */
    public function destroy(PostMedia $postMedia)
    {
        Storage::disk('public')->delete($postMedia->file);

        if ($postMedia->thumbnail) {
            Storage::disk('public')->delete($postMedia->thumbnail);
        }

        $postMedia->delete();

        return back()->with('success', 'Media deleted successfully.');
    }
}