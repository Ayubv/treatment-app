<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreTreatmentRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            
            'name' => 'required|string|max:255',
            'user_id' => 'nullable|exists:users,id',
            'age' => 'required|integer|min:0|max:150',
            'disease_name' => 'required|string|max:255',
            'treatment_dosage' => 'required|string|max:1000',
            'temperature' => 'required|numeric|min:80|max:108',
            'gender' => 'required|in:male,female',
            'disease_description' => 'nullable|string|max:1000',
            'cattle_breed' => 'required|string|max:255',
            'symptom' => 'required|string',
            'weight' => 'required|numeric|min:0',
        ];
    }
}
