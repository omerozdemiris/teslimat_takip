<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Driver;
use Illuminate\Http\Request;

class DriverController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();
        $drivers = Driver::whereHas('applies', function ($query) use ($user) {
            $query->where('company_id', $user->company_id);
        })->with('applies')->get();

        return response()->json($drivers);
    }

    public function show($id, Request $request)
    {
        $user = $request->user();
        $driver = Driver::whereHas('applies', function ($query) use ($user) {
            $query->where('company_id', $user->company_id);
        })->with('applies')->findOrFail($id);

        return response()->json($driver);
    }
}
