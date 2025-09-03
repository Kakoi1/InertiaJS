<?php

namespace App\Http\Controllers;

use App\Models\Posts;
use Auth;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class Controller extends \Illuminate\Routing\Controller
{
    public function index()
    {
        $post = Posts::with('user')->get();
        return Inertia::render('dashboard', ['posts' => $post]);
    }

    public function storePost(Request $request)
    {

        $validate = $request->validate([
            'name' => 'required|string|max:255',
            'subject' => 'required|string|max:255',
            'message' => 'required|string',
            'uploaded' => 'nullable|file|mimes:jpg,png,pdf|max:2048',
        ]);

        $data = [
            'name' => $validate['name'],
            'subject' => $validate['subject'],
            'message' => $validate['message'],
            'user_id' => Auth()->id(),
        ];
        if ($request->hasFile('uploaded')) {
            $path = $request->file('uploaded')->store('uploads', 'public');
            $data['uploaded'] = $path;
        }

        Posts::create($data);
        return redirect()->route('dashboard')->with('success', 'Post Submitted');
    }
    public function singlePost($id)
    {
        $post = Posts::findOrFail($id);
        return $post;
    }
    public function viewPost($id)
    {
        $post = $this->singlePost($id);
        $user_id = Auth::id();
        if (!$post) {
            return back()->withErrors('Post Not found');
        }
        $data = [
            'post' => $post,
            'user_id' => $user_id
        ];
        return Inertia::render('ViewPost', $data);
    }
    public function editPost($id)
    {
        $post = $this->singlePost($id);

        if (!$post) {
            return back()->withErrors('Post Not found');
        }
        $data = [
            'post' => $post,

        ];
        return Inertia::render('Modify', $data);
    }

    public function removeFile(Request $request)
    {
        $id = $request->id;

        if (!$id) {
            return back()->withErrors('no id provided');
        }
        $post = $this->singlePost($id);
        if (!$post) {
            return back()->withErrors('no post found');
        }

        if ($post->uploaded && Storage::disk('public')->exists($post->uploaded)) {
            Storage::disk('public')->delete($post->uploaded);
        }
        $post->uploaded = null;
        $post->save();

        return redirect(route('editpost', $id))->with('success', 'file Removed');
    }

    public function updatePost(Request $request, $id)
    {
        $post = Posts::findOrFail($id);

        $validate = $request->validate([
            'name' => 'required|string|max:255',
            'subject' => 'required|string|max:255',
            'message' => 'required|string',
            'uploaded' => 'nullable|file|mimes:jpg,png,pdf|max:2048',
        ]);

        $data = [
            'name' => $validate['name'],
            'subject' => $validate['subject'],
            'message' => $validate['message'],
        ];
        if ($request->hasFile('uploaded')) {

            if ($post->uploaded && Storage::disk('public')->exists($post->uploaded)) {
                Storage::disk('public')->delete($post->uploaded);
            }
            $path = $request->file('uploaded')->store('uploads', 'public');
            $data['uploaded'] = $path;
        }
        $post->update($data);
        return redirect(route('editpost', $id))->with('success', 'Post Updated');
    }
    public function downloadFile(Request $request)
    {
        $post = Posts::findOrFail($request->id);
        $filePath = $post->uploaded; // Path relative to 'public' disk (e.g., 'documents/file.pdf')
        $fileName = basename($filePath); // Extract filename for download

        // Ensure file exists in storage
        if (!Storage::disk('public')->exists($filePath)) {
            abort(404, 'File not found');
        }

        // Get the absolute path to the file
        $absolutePath = Storage::disk('public')->path($filePath);

        return response()->download($absolutePath, $fileName);
    }
}
