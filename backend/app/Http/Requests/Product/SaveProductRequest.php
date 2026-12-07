<?php

namespace App\Http\Requests\Product;

use App\Rules\SafeTipTapDocument;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class SaveProductRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user() !== null;
    }

    public function rules(): array
    {
        return [
            'status' => ['required', Rule::in(['draft', 'published'])],
            'product_category_id' => ['nullable', 'integer', 'exists:product_categories,id'],
            'featured_media_id' => ['nullable', 'integer', Rule::exists('media_items', 'id')->whereIn('mime_type', ['image/jpeg', 'image/png', 'image/webp'])],
            'translations' => ['required', 'array'],
            'translations.en.title' => ['required', 'string', 'max:255'],
            'translations.*' => ['array:title,body'],
            'translations.*.title' => ['nullable', 'string', 'max:255'],
            'translations.*.body' => ['nullable', 'array', new SafeTipTapDocument],
        ];
    }

    protected function withValidator($validator): void
    {
        $validator->after(function ($validator): void {
            $translations = $this->input('translations', []);
            if (! is_array($translations)) {
                return;
            }
            if (array_diff(array_keys($translations), ['en', 'fa', 'ps'])) {
                $validator->errors()->add('translations', 'Only English, Dari and Pashto are supported.');
            }
            if ($this->input('status') !== 'published') {
                return;
            }
            foreach (['product_category_id', 'featured_media_id'] as $field) {
                if (! $this->input($field)) {
                    $validator->errors()->add($field, 'This field is required to publish.');
                }
            }
            foreach (['title', 'body'] as $field) {
                $value = data_get($translations, "en.$field");
                if ($value === null || $value === '' || ($field === 'body' && ! $this->hasBodyText($value))) {
                    $validator->errors()->add("translations.en.$field", 'English '.$field.' is required to publish.');
                }
            }
            foreach (['fa', 'ps'] as $locale) {
                $entry = $translations[$locale] ?? [];
                if (! is_array($entry) || array_filter($entry, fn ($value, $key) => $key === 'body' ? $this->hasBodyText($value) : ($value !== null && $value !== '' && $value !== []), ARRAY_FILTER_USE_BOTH) === []) {
                    continue;
                }
                foreach (['title', 'body'] as $field) {
                    if (empty($entry[$field]) || ($field === 'body' && ! $this->hasBodyText($entry[$field]))) {
                        $validator->errors()->add("translations.$locale.$field", 'Complete this translation before publishing.');
                    }
                }
            }
        });
    }

    private function hasBodyText(mixed $node): bool
    {
        if (! is_array($node)) {
            return false;
        }
        if (trim((string) ($node['text'] ?? '')) !== '') {
            return true;
        }
        foreach (is_array($node['content'] ?? null) ? $node['content'] : [] as $child) {
            if ($this->hasBodyText($child)) {
                return true;
            }
        }

        return false;
    }
}
