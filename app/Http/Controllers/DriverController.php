<?php

namespace App\Http\Controllers;

use App\Models\Driver;
use App\Models\Apply;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class DriverController extends Controller
{
    public function register(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'surname' => 'required|string|max:255',
            'phone' => 'required|string|max:20',
            'address' => 'required|string',
            'license_plate' => 'required|string|max:20',
            'email' => 'required|email|unique:drivers',
            'password' => 'required|string|min:6',
            'company_id' => 'required|exists:companies,id'
        ]);

        $driver = Driver::create([
            'name' => $request->name,
            'surname' => $request->surname,
            'phone' => $request->phone,
            'address' => $request->address,
            'license_plate' => $request->license_plate,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'company_id' => $request->company_id
        ]);

        Apply::create([
            'driver_id' => $driver->id,
            'company_id' => $request->company_id,
            'status' => 0
        ]);

        return response()->json(['message' => 'Başvuru başarıyla oluşturuldu'], 201);
    }

    public function login(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required'
        ]);

        $driver = Driver::where('email', $request->email)->first();

        if (!$driver || !Hash::check($request->password, $driver->password)) {
            return response()->json(['message' => 'Geçersiz kimlik bilgileri'], 401);
        }

        $apply = Apply::where('driver_id', $driver->id)->first();

        if (!$apply || $apply->status !== 1) {
            return response()->json(['message' => 'Başvurunuz henüz onaylanmamış'], 403);
        }

        $token = $driver->createToken('driver-token')->plainTextToken;

        return response()->json([
            'driver' => $driver,
            'token' => $token
        ]);
    }

    public function getProducts(Request $request)
    {
        $driver = $request->user();
        $apply = Apply::where('driver_id', $driver->id)->first();

        if (!$apply || $apply->status !== 1) {
            return response()->json(['message' => 'Yetkisiz erişim'], 403);
        }

        $products = \App\Models\Product::where('company_id', $apply->company_id)
            ->with('category')
            ->get();

        return response()->json($products);
    }

    public function createDelivery(Request $request)
    {
        $driver = $request->user();
        $apply = Apply::where('driver_id', $driver->id)->first();

        if (!$apply || $apply->status !== 1) {
            return response()->json(['message' => 'Yetkisiz erişim'], 403);
        }

        $request->validate([
            'products' => 'required|array',
            'products.*.product_id' => 'required|exists:products,id',
            'products.*.quantity' => 'required|integer|min:1'
        ]);

        $deliver = \App\Models\Deliver::create([
            'company_id' => $apply->company_id,
            'driver_id' => $driver->id,
            'total_product_count' => count($request->products),
            'status' => 0 // 0: yola çıktı
        ]);

        foreach ($request->products as $product) {
            \App\Models\DeliveredProduct::create([
                'deliver_id' => $deliver->id,
                'product_id' => $product['product_id'],
                'quantity' => $product['quantity']
            ]);
        }

        return response()->json(['message' => 'Teslimat oluşturuldu', 'deliver_id' => $deliver->id, 'deliver' => $deliver], 201);
    }

    public function myDeliveries(Request $request)
    {
        $driver = $request->user();
        $deliveries = \App\Models\Deliver::where('driver_id', $driver->id)
            ->where('status', 0)
            ->with('deliveredProducts.product')
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json($deliveries);
    }

    public function completeDelivery(Request $request, $id)
    {
        $driver = $request->user();
        $delivery = \App\Models\Deliver::where('id', $id)
            ->where('driver_id', $driver->id)
            ->firstOrFail();

        return response()->json([
            'deliver_id' => $delivery->id,
            'products' => $delivery->deliveredProducts->map(function ($dp) {
                return [
                    'product_id' => $dp->product_id,
                    'quantity' => $dp->quantity
                ];
            }),
            'created_at' => $delivery->created_at
        ]);
    }

    public function deliveryHistory(Request $request)
    {
        $driver = $request->user();
        $deliveries = \App\Models\Deliver::where('driver_id', $driver->id)
            ->where('status', 1)
            ->with(['driver.company', 'deliveredProducts.product'])
            ->orderBy('scanned_at', 'desc')
            ->get();

        return response()->json($deliveries);
    }
}
