<?php

namespace App\Http\Controllers;

use App\Models\Deliver;
use Illuminate\Http\Request;

class DeliverController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();
        $delivers = Deliver::where('company_id', $user->company_id)
            ->where('status', 0)
            ->with(['driver', 'deliveredProducts.product'])
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json($delivers);
    }

    public function scan(Request $request)
    {
        $request->validate([
            'deliver_id' => 'required|exists:delivers,id'
        ]);

        $user = $request->user();
        $deliver = Deliver::where('id', $request->deliver_id)
            ->where('company_id', $user->company_id)
            ->with(['driver.company', 'deliveredProducts.product'])
            ->firstOrFail();

        $deliver->update([
            'status' => 1,
            'scanned_at' => now()
        ]);

        return response()->json([
            'message' => 'Teslimat onaylandı',
            'delivery' => $deliver
        ]);
    }

    public function history(Request $request)
    {
        $user = $request->user();
        $delivers = Deliver::where('company_id', $user->company_id)
            ->where('status', 1)
            ->with(['driver.company', 'deliveredProducts.product'])
            ->orderBy('scanned_at', 'desc')
            ->get();

        return response()->json($delivers);
    }
}
