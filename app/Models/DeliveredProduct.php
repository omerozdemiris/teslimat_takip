<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class DeliveredProduct extends Model
{
    use HasFactory;

    protected $fillable = [
        'deliver_id',
        'product_id',
        'quantity'
    ];

    public function deliver()
    {
        return $this->belongsTo(Deliver::class);
    }

    public function product()
    {
        return $this->belongsTo(Product::class);
    }
}
