<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Posts extends Model
{
    protected $fillable = [
        'name',
        'user_id',
        'subject',
        'message',
        'uploaded',
        'date',
    ];
    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
