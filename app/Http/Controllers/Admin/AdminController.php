<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Product;
use Illuminate\Http\Request;

class AdminController extends Controller
{
    public function dashboard(Request $request)
    {
        $user = $request->user();

        $stats = [
            'total_categories' => Category::where('company_id', $user->company_id)->count(),
            'total_products' => Product::where('company_id', $user->company_id)->count(),
            'pending_applies' => \App\Models\Apply::where('company_id', $user->company_id)->where('status', 0)->count(),
            'pending_delivers' => \App\Models\Deliver::where('company_id', $user->company_id)->where('status', 0)->count(),
            'completed_delivers' => \App\Models\Deliver::where('company_id', $user->company_id)->where('status', 1)->count()
        ];

        return response()->json($stats);
    }
}
