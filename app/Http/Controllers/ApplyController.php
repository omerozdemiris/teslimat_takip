<?php

namespace App\Http\Controllers;

use App\Models\Apply;
use Illuminate\Http\Request;

class ApplyController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();
        $applies = Apply::where('company_id', $user->company_id)
            ->with('driver')
            ->get();
        
        return response()->json($applies);
    }

    public function approve($id, Request $request)
    {
        $user = $request->user();
        $apply = Apply::where('id', $id)
            ->where('company_id', $user->company_id)
            ->firstOrFail();

        $apply->update(['status' => 1]);
        
        return response()->json(['message' => 'Başvuru onaylandı']);
    }

    public function reject($id, Request $request)
    {
        $user = $request->user();
        $apply = Apply::where('id', $id)
            ->where('company_id', $user->company_id)
            ->firstOrFail();

        $apply->update(['status' => 2]);
        
        return response()->json(['message' => 'Başvuru reddedildi']);
    }
}
