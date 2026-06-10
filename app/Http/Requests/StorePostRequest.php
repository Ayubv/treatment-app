<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StorePostRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'data' => ['required', 'array'],
            'data.type' => ['required', 'string', 'in:posts'],
            'data.attributes' => ['required', 'array'],
            'data.attributes.title' => [
                $this->isMethod('post') ? 'required' : 'sometimes', 
                'string', 
                'max:255'
            ],
            'data.attributes.content' => [
                $this->isMethod('post') ? 'required' : 'sometimes', 
                'string'
            ],
        ];
    }
}