<?php

namespace App\Http\Resources\V1;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class NewsResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
{
    return [
        'type' => 'news',
        'id' => (string) $this->id,

        'attributes' => [
            'title' => $this->title,
            'slug' => $this->slug,
            'content' => $this->content,
            'status' => $this->status,

            'image_url' => $this->image_url
                ? asset('storage/' . $this->image_url)
                : null,

            'published_at' => $this->published_at,
            'created_at' => $this->created_at,
        ],

        'relationships' => [
            'author' => [
                'data' => [
                    'type' => 'users',
                    'id' => (string) $this->user_id,
                ]
            ]
        ],

        'links' => [
            'self' => url('/api/v1/news/' . $this->id),
        ]
    ];
}
}