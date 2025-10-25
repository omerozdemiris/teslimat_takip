<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\Request;

class ProductController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();
        $products = Product::where('company_id', $user->company_id)
            ->with('category')
            ->get();

        return response()->json($products);
    }

    public function store(Request $request)
    {
        $user = $request->user();

        $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'price' => 'nullable|numeric',
            'category_id' => 'required|exists:categories,id'
        ]);

        $product = Product::create([
            'name' => $request->name,
            'description' => $request->description,
            'price' => $request->price,
            'stock' => 0, // Default stok 0
            'category_id' => $request->category_id,
            'company_id' => $user->company_id
        ]);

        return response()->json($product, 201);
    }

    public function show($id, Request $request)
    {
        $user = $request->user();
        $product = Product::where('id', $id)
            ->where('company_id', $user->company_id)
            ->with('category')
            ->firstOrFail();

        return response()->json($product);
    }

    public function update(Request $request, $id)
    {
        $user = $request->user();
        $product = Product::where('id', $id)
            ->where('company_id', $user->company_id)
            ->firstOrFail();

        $product->update($request->all());
        return response()->json($product);
    }

    public function destroy($id, Request $request)
    {
        $user = $request->user();
        $product = Product::where('id', $id)
            ->where('company_id', $user->company_id)
            ->firstOrFail();

        $product->delete();
        return response()->json(null, 204);
    }
}
