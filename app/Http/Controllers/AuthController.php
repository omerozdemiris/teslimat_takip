<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    public function login(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required'
        ]);

        $user = User::where('email', $request->email)->first();

        if (!$user || !Hash::check($request->password, $user->password)) {
            return response()->json(['message' => 'Geçersiz kimlik bilgileri'], 401);
        }

        if ($user->status !== 'active') {
            return response()->json(['message' => 'Hesabınız aktif değil'], 403);
        }

        // Admin kontrolü - sadece role=admin olanlar giriş yapabilir
        if ($user->role !== 'admin') {
            return response()->json(['message' => 'Bu panele erişim yetkiniz yok'], 403);
        }

        $token = $user->createToken('admin-token')->plainTextToken;

        return response()->json([
            'user' => $user,
            'token' => $token
        ]);
    }
}
