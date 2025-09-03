import React, { useState } from 'react'
import AppLayout from '@/layouts/app-layout';
import { editpost } from '@/routes';
import { Head, router } from '@inertiajs/react';
function Modify({post}) {

        const breadcrumbs = [
            {
                title: `Modify Post: ${post.name}`,
                href: editpost(post.id).url,
            },
        ];
        const [formData , setFormdata] = useState({
            id: post.id,
            name: post.name,
            subject: post.subject,
            message: post.message,
            uploaded: post.uploaded,
            file: null 
        });

    const [isSubmitting, setIsSubmitting] = useState(false);
    
    const handleSubmit = (e)=>{
        e.preventDefault();
        const data = new FormData();

        data.append('name', formData.name);
        data.append('subject', formData.subject);
        data.append('message', formData.message);
        if (formData.file) {
            data.append('uploaded', formData.file);
        }
        
        router.post(`/update-post/${formData.id}`, data ,{
            onSuccess: () =>{
            }
        })
    }
    const handleFileChange = (e) =>{
        const file = e.target.files?.[0] || null;
        setFormdata({...formData, file: file});
    }
    const handleConfirmation = () =>{
        if (confirm('Are you sure you want to remove this file?')) {
            router.post('/remove-file', {id: formData.id}, {
                onSuccessc: () =>{
                    alert('File Removed');
                }
            })
        }
    }
  return (
    <AppLayout breadcrumbs={breadcrumbs}>
          <Head title=" Modify Post" />
            
            <div className="max-w-2xl mx-auto px-4 py-8">
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Create New Post</h1>
                    
                    <form onSubmit={handleSubmit} encType='multipart/form-data'>
                        <div className="mb-4">
                            <label htmlFor="name-input" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                                Your Name
                            </label>
                            <input 
                                type="text" 
                                value={formData.name} 
                                onChange={(e) => setFormdata({...formData, name: e.target.value})} 
                                id="name-input" 
                                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                placeholder="Enter your name"
                                required
                            />
                        </div>
                        
                        <div className="mb-4">
                            <label htmlFor="subject-input" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                                Post Subject
                            </label>
                            <input 
                                type="text"
                                value={formData.subject} 
                                onChange={(e) => setFormdata({...formData, subject: e.target.value})} 
                                id="subject-input" 
                                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                placeholder="What's this post about?"
                                required
                            />
                        </div>
                        
                        <div className="mb-4">
                            <label htmlFor="message" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                                Your Message
                            </label>
                            <textarea 
                                id="message"
                                value={formData.message} 
                                onChange={(e) => setFormdata({...formData, message: e.target.value})} 
                                rows="6" 
                                className="block p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" 
                                placeholder="Write your post content here..."
                                required
                            ></textarea>
                        </div>

                        <div className="mb-6">
                        {!formData.uploaded ? (
                            <>
                            <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white" htmlFor="user_avatar">
                                Upload File (Optional)
                            </label>
                            <input 
                                onChange={handleFileChange}
                                className="block w-full text-sm text-gray-900 border border-gray-300 rounded-lg cursor-pointer bg-gray-50 dark:text-gray-400 focus:outline-none dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400"
                                aria-describedby="user_avatar_help" 
                                id="user_avatar" 
                                type="file"/>
                           
                            </>
                        ):(  
                            <div className="mt-1 text-sm text-gray-500 dark:text-gray-400" id="user_avatar_help">
                                {formData.uploaded ? `Selected: ${formData.uploaded}` : 'Upload an image or document to accompany your post'}
                                {/* <br /> */}
                                <span className='text-white bg-red-600  p-1.5 rounded-md ml-3 hover:bg-red-700 cursor-pointer' onClick={handleConfirmation}>remove File</span>
                            </div>
                        )}
                        </div>
                      
                        <button 
                            type="submit" 
                            disabled={isSubmitting}
                            className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isSubmitting ? 'Submitting...' : 'Submit Post'}
                        </button>
                    </form>
                </div>
            </div>
    </AppLayout>
  )
}

export default Modify