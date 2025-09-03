import AppLayoutTemplate from '@/layouts/app/app-sidebar-layout';
import { type BreadcrumbItem } from '@/types';
import { useEffect, useState, type ReactNode } from 'react';
import { usePage } from '@inertiajs/react';

interface AppLayoutProps {
  children: ReactNode;
  breadcrumbs?: BreadcrumbItem[];
}

interface FlashProps {
  success?: string;
  error?: string;
}

export default function AppLayout({ children, breadcrumbs, ...props }: AppLayoutProps) {
  const { flash } = usePage().props as unknown as { flash: FlashProps };
  const [message, setMessage] = useState<{ success?: string; error?: string }>({});

  useEffect(() => {
    if (flash.success || flash.error) {
      setMessage(flash);

      // Auto-hide after 3 seconds
      const timer = setTimeout(() => {
        setMessage({});
        location.reload();
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [flash]);

  return (
    <AppLayoutTemplate breadcrumbs={breadcrumbs} {...props}>
      <div className="container mx-auto mt-4">
        {message.success && (
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-2 rounded mb-4">
            {message.success}
          </div>
        )}
        {message.error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded mb-4">
            {message.error}
          </div>
        )}
      </div>
      {children}
    </AppLayoutTemplate>
  );
}
