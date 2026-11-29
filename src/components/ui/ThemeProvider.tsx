'use client';

import React from 'react';
import { useThemeEffect } from '../../hooks/useTheme';

interface ThemeProviderProps {
  children: React.ReactNode;
}

const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  useThemeEffect();

  return <>{children}</>;
};

export { ThemeProvider };
