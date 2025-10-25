<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\DriverController;
use App\Http\Controllers\CompanyController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\Admin\AdminController;
use App\Http\Controllers\Admin\CategoryController;
use App\Http\Controllers\Admin\ProductController;
use App\Http\Controllers\Admin\DriverController as AdminDriverController;
use App\Http\Controllers\ApplyController;
use App\Http\Controllers\DeliverController;

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});

Route::post('/login', [AuthController::class, 'login']);

Route::prefix('driver')->group(function () {
    Route::post('/register', [DriverController::class, 'register']);
    Route::post('/login', [DriverController::class, 'login']);

    Route::middleware('auth:sanctum')->group(function () {
        Route::get('/products', [DriverController::class, 'getProducts']);
        Route::post('/delivery', [DriverController::class, 'createDelivery']);
        Route::get('/deliveries', [DriverController::class, 'myDeliveries']);
        Route::get('/deliveries/history', [DriverController::class, 'deliveryHistory']);
        Route::get('/delivery/{id}/complete', [DriverController::class, 'completeDelivery']);
    });
});

Route::prefix('companies')->group(function () {
    Route::get('/', [CompanyController::class, 'index']);
    Route::post('/', [CompanyController::class, 'store']);
    Route::get('/{id}', [CompanyController::class, 'show']);
    Route::put('/{id}', [CompanyController::class, 'update']);
    Route::delete('/{id}', [CompanyController::class, 'destroy']);
});

// Admin API Routes
Route::middleware(['auth:sanctum', 'admin.auth'])->prefix('admin')->group(function () {
    Route::get('/dashboard', [AdminController::class, 'dashboard']);

    Route::apiResource('categories', CategoryController::class);
    Route::apiResource('products', ProductController::class);
    Route::apiResource('drivers', AdminDriverController::class)->only(['index', 'show']);

    Route::get('/applies', [ApplyController::class, 'index']);
    Route::post('/applies/{id}/approve', [ApplyController::class, 'approve']);
    Route::post('/applies/{id}/reject', [ApplyController::class, 'reject']);

    Route::get('/delivers', [DeliverController::class, 'index']);
    Route::get('/delivers/history', [DeliverController::class, 'history']);
    Route::post('/delivers/scan', [DeliverController::class, 'scan']);
});
