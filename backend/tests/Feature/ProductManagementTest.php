<?php

namespace Tests\Feature;

use App\Models\MediaItem;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ProductManagementTest extends TestCase
{
    use RefreshDatabase;

    public function test_products_are_protected_and_published_products_can_be_searched(): void
    {
        $this->getJson('/api/products')->assertUnauthorized();
        $this->deleteJson('/api/product-categories/1')->assertUnauthorized();
        $this->actingAs(User::factory()->create());
        $category = $this->postJson('/api/product-categories', ['names' => ['en' => 'Materials']])->assertOk()->json('id');
        $media = MediaItem::create(['path' => 'media/product.jpg', 'original_name' => 'product.jpg', 'mime_type' => 'image/jpeg', 'file_size' => 5]);
        $body = ['type' => 'doc', 'content' => [['type' => 'paragraph', 'content' => [['type' => 'text', 'text' => 'A description']]]]];
        $data = ['status' => 'published', 'product_category_id' => $category, 'featured_media_id' => $media->id, 'translations' => ['en' => ['title' => 'Sample product', 'body' => $body]]];
        $this->postJson('/api/products', array_replace($data, ['featured_media_id' => null]))->assertUnprocessable()->assertJsonValidationErrors('featured_media_id');
        $productId = $this->postJson('/api/products', $data)->assertCreated()->assertJsonPath('data.slug', 'sample-product')->json('data.id');
        $this->postJson('/api/products', array_replace($data, ['status' => 'draft']))->assertCreated()->assertJsonPath('data.slug', 'sample-product-1');
        $this->getJson('/api/public/products/sample-product?locale=en')->assertOk()->assertJsonPath('data.title', 'Sample product');
        $this->getJson('/api/public/products/sample-product?locale=fa')->assertNotFound();
        $this->getJson('/api/public/products?locale=en&categories[]='.$category)->assertOk()->assertJsonPath('total', 1);
        $this->getJson('/api/public/products?locale=en&exclude='.$productId)->assertOk()->assertJsonPath('total', 0);
        $this->getJson('/api/dashboard/overview?locale=en')->assertOk()->assertJsonPath('data.summaries.1.value', 1);
        $this->getJson('/api/public/products?locale=en&search=Sample')->assertOk()->assertJsonPath('total', 1)->assertJsonPath('data.0.title', 'Sample product');
        $this->getJson('/api/public/products?locale=fa')->assertOk()->assertJsonPath('total', 0);
        $this->deleteJson('/api/media/'.$media->id)->assertStatus(409);
        $this->deleteJson('/api/product-categories/'.$category)->assertNoContent();
        $this->assertDatabaseHas('products', ['id' => $productId, 'product_category_id' => null]);
        $this->getJson('/api/public/products/sample-product?locale=en')->assertOk()->assertJsonPath('data.category', null);
        $this->assertDatabaseHas('media_items', ['id' => $media->id]);
    }
}
