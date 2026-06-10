<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\JsonApi\JsonApiResource;

class DeseasesResource extends JsonApiResource
{
    /**
     * The resource's attributes.
     */
    public $attributes = [

       'name',
        'slug',
        'category',
        'description',
        'causes',
        'advice',
    ];

    /**
     * The resource's relationships.
     */
    public $relationships = [
        // ...
    ];







  public function toAttributes(Request $request): array
    {
        return [
            'name' => $this->name,
            'slug' => $this->slug,
            'category' => $this->category,
            'description' => $this->description,
            'causes' => $this->causes,
            'advice' => $this->advice,
        ];
    }

    /**
     * Relationships (optional)
     */
    public function toRelationships(Request $request): array
    {
        return [
            // 'symptoms' => fn () => SymptomResource::collection($this->whenLoaded('symptoms')),
        ];
    }






}
