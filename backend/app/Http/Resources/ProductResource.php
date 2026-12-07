<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ProductResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return ['id' => $this->id, 'slug' => $this->slug, 'status' => $this->status, 'product_category_id' => $this->product_category_id, 'featured_media_id' => $this->featured_media_id,
            'featured_media' => $this->featuredMedia ? (new MediaItemResource($this->featuredMedia))->toArray($request) : null,
            'category' => $this->category ? ['id' => $this->category->id, 'slug' => $this->category->slug, 'names' => $this->category->translations->pluck('name', 'locale')] : null,
            'translations' => $this->translations->keyBy('locale')->map(fn ($entry) => ['title' => $entry->title, 'body' => $entry->body]), 'created_at' => $this->created_at, 'updated_at' => $this->updated_at];
    }
}
