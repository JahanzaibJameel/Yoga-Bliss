'use client';

import { useRouter } from 'next/navigation';
import { EmptyState } from '../components/ui/EmptyState';
import { Home, Search } from 'lucide-react';

export default function NotFound() {
  const router = useRouter();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 via-white to-pink-50 px-4">
      <EmptyState
        icon={<Home className="w-16 h-16 text-purple-600" />}
        title="Page not found"
        description="The page you're looking for doesn't exist or has been moved."
        action={{
          label: 'Go home',
          onClick: () => router.push('/'),
          variant: 'primary'
        }}
      />
    </div>
  );
}
