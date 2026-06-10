<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class PostResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => (string) $this->id,
            'type' => 'posts',
            'attributes' => [
                'title'      => $this->title,
                'content'    => $this->content,
                'status'     => $this->status,
                'created_at' => $this->created_at,
                'updated_at' => $this->updated_at,
            ],
            // This maps your Spatie '?include=user' relationships automatically when requested
            'relationships' => [
                'user' => [
                    'data' => $this->relationLoaded('user') && $this->user 
                        ? [
                            'id'   => (string) $this->user->id,
                            'type' => 'users',
                        ] 
                        : null,
                ],
            ],
        ];
    }
}