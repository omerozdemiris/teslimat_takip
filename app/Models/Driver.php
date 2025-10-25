<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Laravel\Sanctum\HasApiTokens;

class Driver extends Model
{
    use HasFactory, HasApiTokens;

    protected $fillable = [
        'name',
        'surname',
        'phone',
        'address',
        'license_plate',
        'email',
        'password',
        'company_id'
    ];

    protected $hidden = [
        'password'
    ];

    public function applies()
    {
        return $this->hasMany(Apply::class);
    }

    public function company()
    {
        return $this->belongsTo(Company::class);
    }

    public function delivers()
    {
        return $this->hasMany(Deliver::class);
    }
}
