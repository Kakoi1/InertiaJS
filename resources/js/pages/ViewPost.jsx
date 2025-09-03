import React from 'react';
import AppLayout from '@/layouts/app-layout';
import { usePage } from '@inertiajs/react';
import { viewpost } from '@/routes';
import { router } from '@inertiajs/react';
import axios from 'axios';

function ViewPost({ post, user_id }) {
    // Define breadcrumbs inside the component to use dynamic post data
    const breadcrumbs = [
        {
            title: `View Post: ${post.name}`,
            href: viewpost(post.id).url,
        },
    ];
    const handleRedirect = (pId) =>{
        router.visit(`/modify/${pId}`);
    }
  const downloadFile = async () => {
    try {
      const response = await axios.get(`/download/${post.id}`, {
        responseType: 'blob',
      });

      const blob = new Blob([response.data], { type: response.headers['content-type'] });
      const filename =
        response.headers['content-disposition']?.match(/filename="(.+)"/)?.[1] ||
        'downloaded_file';
      const link = document.createElement('a');
      link.href = window.URL.createObjectURL(blob);
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(link.href);
    } catch (error) {
      console.error('Download failed', error);
      alert('Error downloading file');
    }
  };
console.log(post);

    return (
        <AppLayout>
            <div className="min-h-screen dark:bg-transparent bg-gray-100 flex items-center justify-center p-6">
                <div className="w-full max-w-3xl  dark:bg-gray-800  bg-white  rounded-2xl p-6">
                    {/* Header */}
                    <div className="mb-6 border-b pb-4">
                        <h1 className="text-2xl font-bold dark:text-white text-gray-800">{post.name}</h1>
                        <p className="text-sm dark:text-white text-gray-500">Posted by User ID: {user_id}</p>
                    </div>

                    {/* Post Subject */}
                    <div className="mb-4">
                        <h2 className="text-lg font-semibold dark:text-white text-gray-700">Subject</h2>
                        <p className="text-gray-600 dark:text-white mt-1">{post.subject}</p>
                    </div>

                    {/* Post Message */}
                    <div className="mb-6">
                        <h2 className="text-lg font-semibold dark:text-white text-gray-700">Message</h2>
                        <p className="text-gray-600 mt-1 dark:text-white whitespace-pre-line">{post.message}</p>
                    </div>
                    <div className="mb-6">
                    <h2 className="text-lg font-semibold dark:text-white text-gray-700">File</h2>
                    {post.uploaded ? (
                        <div className="mt-1">
                            <p className="text-gray-600 dark:text-white whitespace-pre-line">
                                {post.uploaded.split('/').pop()}
                            </p>
                            <button
      onClick={downloadFile}
      className="rounded-lg bg-blue-500 text-white px-4 py-2 hover:bg-blue-600"
    >
      Download File
    </button>
                            </div>
                        ) : (
                                <p className="text-gray-500 dark:text-gray-400 mt-1">No file uploaded</p>
                        )}
                    </div>

                    {/* Actions */}
                    { user_id === post.user_id ? (
                         <div className="flex gap-4">
                        <button onClick={() => handleRedirect(post.id)} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                            Edit
                        </button>
                        <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700">
                            Delete
                        </button>
                        </div>
                    ):( <></> )
                   }
                   
                </div>
            </div>
        </AppLayout>
    );
}

export default ViewPost;