<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreNewsRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        // Set this to true to allow the request to pass through
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            // JSON:API Resource Structure Validation
            'data' => ['required', 'array'],
            'data.type' => ['required', 'string', 'in:news'],
            
            // Attributes Validation (Derived from your QueryBuilder filters/sorts)
            'data.attributes' => ['required', 'array'],
            'data.attributes.title' => ['required', 'string', 'max:255'],
            'data.attributes.slug' => ['nullable', 'string'],
            'data.attributes.status' => ['required', 'string', Rule::in(['draft', 'published', 'archived'])],
            'data.attributes.content' => ['required', 'string'],
            'data.attributes.published_at' => ['nullable', 'date'],
            
            // Relationship Validation (Derived from allowedIncludes('author'))
            'data.relationships' => ['nullable', 'array'],
            'data.relationships.author' => ['nullable', 'array'],
            'data.relationships.author.data' => ['required_with:data.relationships.author', 'array'],
            'data.relationships.author.data.type' => ['required_with:data.relationships.author.data', 'string', 'in:users,authors'],
            'data.relationships.author.data.id' => ['required_with:data.relationships.author.data', 'exists:users,id'],
        ];
    }

    /**
     * Get custom attributes for validator errors.
     * This keeps error messages clean (e.g., "The title field is required" instead of "The data.attributes.title field is required").
     */
    public function attributes(): array
    {
        return [
            'data.type' => 'resource type',
            'data.attributes.title' => 'title',
            'data.attributes.status' => 'status',
            'data.attributes.content' => 'content', 
            'data.attributes.published_at' => 'published date',
            'data.relationships.author.data.id' => 'author ID',
        ];
    }
}