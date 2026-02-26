'use client';

import React from 'react';
import { ErrorBoundary } from '../ui/ErrorBoundary';
import { Header } from './Header';
import { Footer } from './Footer';
import { ThemeProvider } from '../ui/ThemeProvider';

interface LayoutWrapperProps {
  children: React.ReactNode;
}

const LayoutWrapper: React.FC<LayoutWrapperProps> = ({ children }) => {
  return (
    <ThemeProvider>
      <ErrorBoundary>
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
      </ErrorBoundary>
    </ThemeProvider>
  );
};

export { LayoutWrapper };
