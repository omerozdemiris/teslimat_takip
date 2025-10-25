<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Company;
use App\Models\User;
use App\Models\Category;
use App\Models\Product;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $company1 = Company::create([
            'name' => 'ABC Lojistik A.Ş.',
            'province' => 'İstanbul',
            'district' => 'Kadıköy',
            'address' => 'Moda Mahallesi, Bağdat Caddesi No:123',
            'phone' => '0216 123 45 67'
        ]);

        $company2 = Company::create([
            'name' => 'XYZ Nakliyat Ltd.',
            'province' => 'Ankara',
            'district' => 'Çankaya',
            'address' => 'Kızılay Mahallesi, Atatürk Bulvarı No:456',
            'phone' => '0312 987 65 43'
        ]);

        User::create([
            'name' => 'Admin User 1',
            'username' => 'admin1',
            'email' => 'admin1@abclojistik.com',
            'password' => Hash::make('123456'),
            'company_id' => $company1->id,
            'role' => 'admin',
            'status' => 'active'
        ]);

        User::create([
            'name' => 'Admin User 2',
            'username' => 'admin2',
            'email' => 'admin2@xyznakliyat.com',
            'password' => Hash::make('123456'),
            'company_id' => $company2->id,
            'role' => 'admin',
            'status' => 'active'
        ]);

        $category1 = Category::create([
            'name' => 'Elektronik',
            'description' => 'Elektronik ürünler',
            'company_id' => $company1->id
        ]);

        $category2 = Category::create([
            'name' => 'Gıda',
            'description' => 'Gıda ürünleri',
            'company_id' => $company1->id
        ]);

        $category3 = Category::create([
            'name' => 'Tekstil',
            'description' => 'Tekstil ürünleri',
            'company_id' => $company2->id
        ]);

        Product::create([
            'name' => 'Laptop',
            'description' => 'Dell Laptop',
            'price' => 15000.00,
            'stock' => 50,
            'category_id' => $category1->id,
            'company_id' => $company1->id
        ]);

        Product::create([
            'name' => 'Telefon',
            'description' => 'Samsung Galaxy',
            'price' => 8000.00,
            'stock' => 100,
            'category_id' => $category1->id,
            'company_id' => $company1->id
        ]);

        Product::create([
            'name' => 'Ekmek',
            'description' => 'Tam buğday ekmeği',
            'price' => 5.50,
            'stock' => 200,
            'category_id' => $category2->id,
            'company_id' => $company1->id
        ]);

        Product::create([
            'name' => 'Tişört',
            'description' => 'Pamuklu tişört',
            'price' => 150.00,
            'stock' => 75,
            'category_id' => $category3->id,
            'company_id' => $company2->id
        ]);
    }
}