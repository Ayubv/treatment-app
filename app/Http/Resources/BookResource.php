<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class BookResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [

            'type' => 'books',

            'id' => (string) $this->id,

            'attributes' => [

                'title' => $this->title,
                'slug' => $this->slug,
                'author' => $this->author,
                'isbn' => $this->isbn,
                'description' => $this->description,
                'price' => $this->price,
                'pages' => $this->pages,
                'cover_image' => $this->cover_image,
                'status' => $this->status,
                'published_date' => $this->published_date,
                'created_at' => $this->created_at,
            ],

            'links' => [
                'self' => route('api.books.show', $this->id),
            ]
        ];
    }
}
