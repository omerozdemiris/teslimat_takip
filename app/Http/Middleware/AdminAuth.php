<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class AdminAuth
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $user = $request->user();
        
        // Kullanıcı giriş yapmamışsa
        if (!$user) {
            return response()->json(['message' => 'Oturum açmanız gerekiyor'], 401);
        }
        
        // Kullanıcı admin değilse
        if ($user->role !== 'admin') {
            return response()->json(['message' => 'Bu panele erişim yetkiniz yok'], 403);
        }
        
        // Kullanıcı aktif değilse
        if ($user->status !== 'active') {
            return response()->json(['message' => 'Hesabınız aktif değil'], 403);
        }
        
        return $next($request);
    }
}
