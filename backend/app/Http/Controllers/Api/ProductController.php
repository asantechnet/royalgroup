<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Product\SaveProductRequest;
use App\Http\Resources\ProductResource;
use App\Models\Product;
use App\Models\ProductCategory;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class ProductController extends Controller
{
    private function query()
    {
        return Product::query()->with(['translations', 'category.translations', 'featuredMedia']);
    }

    public function index(Request $request)
    {
        $input = $request->validate(['search' => ['nullable', 'string', 'max:100'], 'status' => ['nullable', 'in:draft,published'], 'category_id' => ['nullable', 'integer'], 'sort' => ['nullable', 'in:updated_at,title'], 'per_page' => ['integer', 'min:1', 'max:50']]);
        $query = $this->query();
        if ($search = trim($input['search'] ?? '')) {
            $query->whereHas('translations', fn ($q) => $q->where('title', 'like', '%'.$search.'%'));
        }
        if (! empty($input['status'])) {
            $query->where('status', $input['status']);
        }
        if (! empty($input['category_id'])) {
            $query->where('product_category_id', $input['category_id']);
        }

        if (($input['sort'] ?? 'updated_at') === 'title') {
            $query->orderByRaw('(SELECT title FROM product_translations WHERE product_id = products.id AND locale = ?) asc', ['en']);
        } else {
            $query->orderByDesc('updated_at');
        }

        return ProductResource::collection($query->orderByDesc('id')->paginate($input['per_page'] ?? 12));
    }

    public function store(SaveProductRequest $request): ProductResource
    {
        $item = DB::transaction(function () use ($request) {
            DB::table('blog_slug_locks')->where('id', 1)->lockForUpdate()->first();
            $input = $request->validated();
            $base = rtrim(Str::limit(Str::slug(data_get($input, 'translations.en.title')), 160, ''), '-') ?: 'product-'.strtolower((string) Str::ulid());
            $slug = $base;
            for ($n = 1; Product::where('slug', $slug)->exists(); $n++) {
                $slug = $base.'-'.$n;
            } $item = new Product;
            $item->slug = $slug;

            return $this->persist($item, $input);
        });

        return new ProductResource($item->load(['translations', 'category.translations', 'featuredMedia']));
    }

    public function show(Product $product): ProductResource
    {
        return new ProductResource($product->load(['translations', 'category.translations', 'featuredMedia']));
    }

    public function update(SaveProductRequest $request, Product $product): ProductResource
    {
        $item = DB::transaction(fn () => $this->persist($product, $request->validated()));

        return new ProductResource($item->load(['translations', 'category.translations', 'featuredMedia']));
    }

    public function destroy(Product $product)
    {
        $product->delete();

        return response()->noContent();
    }

    private function persist(Product $item, array $input): Product
    {
        $item->fill(collect($input)->only(['status', 'product_category_id', 'featured_media_id'])->all())->save();
        foreach (['en', 'fa', 'ps'] as $locale) {
            $translation = $input['translations'][$locale] ?? [];
            if (! filled($translation['title'] ?? null) && empty($translation['body'])) {
                $item->translations()->where('locale', $locale)->delete();
            } else {
                $item->translations()->updateOrCreate(['locale' => $locale], collect($translation)->only(['title', 'body'])->all());
            }
        }

        return $item;
    }

    private function publicQuery(string $locale)
    {
        return $this->query()->where('status', 'published')->whereHas('translations', fn ($q) => $q->where('locale', $locale)->whereNotNull('title')->whereNotNull('body'));
    }

    private function shape(Product $item, string $locale): array
    {
        $tr = $item->translations->firstWhere('locale', $locale);

        return ['id' => $item->id, 'slug' => $item->slug, 'title' => $tr->title, 'body' => $tr->body, 'image' => $item->featuredMedia?->url(), 'category_id' => $item->product_category_id, 'category' => $item->category?->translations->firstWhere('locale', $locale)?->name];
    }

    public function publicIndex(Request $request)
    {
        $input = $request->validate(['locale' => ['required', 'in:en,fa,ps'], 'search' => ['nullable', 'string', 'max:100'], 'categories' => ['nullable', 'array'], 'categories.*' => ['integer'], 'exclude' => ['nullable', 'integer'], 'per_page' => ['integer', 'min:1', 'max:50']]);
        $locale = $input['locale'];
        $q = $this->publicQuery($locale)->when($input['exclude'] ?? null, fn ($q, $id) => $q->where('id', '!=', $id));
        if ($search = trim($input['search'] ?? '')) {
            $escaped = str_replace(['!', '%', '_'], ['!!', '!%', '!_'], $search);
            $q->whereHas('translations', fn ($q) => $q->where('locale', $locale)->whereRaw("title LIKE ? ESCAPE '!'", ['%'.$escaped.'%']));
        }
        if (! empty($input['categories'])) {
            $q->whereIn('product_category_id', $input['categories']);
        }
        $result = $q->latest('id')->paginate($input['per_page'] ?? 12)->through(fn ($item) => $this->shape($item, $locale))->toArray();
        $ids = $this->publicQuery($locale)->select('product_category_id')->whereNotNull('product_category_id');
        $result['filters']['categories'] = ProductCategory::whereIn('id', $ids)->whereHas('translations', fn ($q) => $q->where('locale', $locale))->with('translations')->get()->map(fn ($c) => ['id' => $c->id, 'name' => $c->translations->firstWhere('locale', $locale)->name])->sortBy('name')->values();

        return $result;
    }

    public function publicShow(Request $request, string $slug)
    {
        $input = $request->validate(['locale' => ['required', 'in:en,fa,ps']]);
        $item = $this->publicQuery($input['locale'])->where('slug', $slug)->firstOrFail();

        return ['data' => $this->shape($item, $input['locale'])];
    }
}
