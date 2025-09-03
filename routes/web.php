<?php

use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use function Termwind\render;

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', [Controller::class, 'index'])->name('dashboard');
    Route::get('/view/{id}', [Controller::class, 'viewPost'])->name('viewpost');
    Route::get('/modify/{id}', [Controller::class, 'editPost'])->name('editpost');
    Route::get('/wirte-post', function () {
        return Inertia::render('WritePost');
    })->name('writepost');

    Route::post('submit-post', [Controller::class, 'storePost'])->name('store.post');
    Route::post('remove-file', [Controller::class, 'removefile'])->name('file.post');
    Route::post('update-post/{id}', [Controller::class, 'updatePost'])->name('update.post');
    Route::get('/download/{id}', [Controller::class, 'downloadFile'])->name('file.download');
});


require __DIR__ . '/settings.php';
require __DIR__ . '/auth.php';
