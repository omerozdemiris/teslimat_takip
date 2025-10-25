<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Category;
use Illuminate\Http\Request;

class CategoryController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();
        $categories = Category::where('company_id', $user->company_id)->get();
        return response()->json($categories);
    }

    public function store(Request $request)
    {
        $user = $request->user();
        
        $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string'
        ]);

        $category = Category::create([
            'name' => $request->name,
            'description' => $request->description,
            'company_id' => $user->company_id
        ]);

        return response()->json($category, 201);
    }

    public function show($id, Request $request)
    {
        $user = $request->user();
        $category = Category::where('id', $id)
            ->where('company_id', $user->company_id)
            ->with('products')
            ->firstOrFail();
        
        return response()->json($category);
    }

    public function update(Request $request, $id)
    {
        $user = $request->user();
        $category = Category::where('id', $id)
            ->where('company_id', $user->company_id)
            ->firstOrFail();

        $category->update($request->all());
        return response()->json($category);
    }

    public function destroy($id, Request $request)
    {
        $user = $request->user();
        $category = Category::where('id', $id)
            ->where('company_id', $user->company_id)
            ->firstOrFail();

        $category->delete();
        return response()->json(null, 204);
    }
}
