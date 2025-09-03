import { PlaceholderPattern } from '@/components/ui/placeholder-pattern';
import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import { Head, usePage } from '@inertiajs/react';
import { router } from '@inertiajs/react';

const breadcrumbs = [
    {
        title: 'Dashboard',
        href: dashboard().url,
    },
];

export default function Dashboard() {
    const {props} = usePage();
    const {posts} = props;

    const redirectHandle = (postid) =>{
       router.visit(`/view/${postid}`);
       
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="relative min-h-[100vh] flex-1 overflow-hidden rounded-xl border border-sidebar-border/70 md:min-h-min dark:border-sidebar-border">
                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4'>
                    {posts.map((post, key) => (
                            <div key={key} onClick={() => redirectHandle(post.id)} className='bg-gray-600 p-6 rounded-lg shadow-neutral-50'>
                                <h2 className='text-lg font-bold'>{post.subject}</h2>
                                <hr className='bg-gray-100'/>
                                <p className='text-sm text-gray-50'>{post.message}</p>
                                <p className='text-xs float-end mt-2.5 wrap-break-word'>{post.user.name}</p>
                                <p className='text-xs text-blue-500 float-end mt-2.5 wrap-break-word'>{post.date}</p>
                            </div>
                    ))}
                  </div>
                </div>
            </div>
        </AppLayout>
    );
}
