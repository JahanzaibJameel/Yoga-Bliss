'use client';

import Link from 'next/link';
import { Button } from '../components/ui/Button';
import { EmptyState } from '../components/ui/EmptyState';
import { Home, Search } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 via-white to-pink-50 px-4">
      <EmptyState
        icon={<Home className="w-16 h-16 text-purple-600" />}
        title="Page not found"
        description="The page you're looking for doesn't exist or has been moved."
        action={{
          label: 'Go home',
          onClick: () => window.location.href = '/',
          variant: 'primary'
        }}
      />
    </div>
  );
}
