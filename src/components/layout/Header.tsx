'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Menu, X, Search, Bell, User } from 'lucide-react';
import { Button } from '../ui/Button';
import { ThemeToggle } from '../ui/ThemeToggle';
import { Avatar } from '../ui/Avatar';
import { Badge } from '../ui/Badge';
import { useIsClient } from '../../hooks/useIsClient';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const isClient = useIsClient();

  const navigation = [
    { name: 'Classes', href: '/classes' },
    { name: 'Booking', href: '/booking' },
    { name: 'Instructors', href: '/instructors' },
    { name: 'Community', href: '/community' },
  ];

  return (
    <header className="border-b border-border bg-card/90 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center"
          >
            <div className="flex-shrink-0">
              <div className="text-xl font-bold bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
                Yoga Bliss
              </div>
            </div>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navigation.map((item) => (
              <motion.a
                key={item.name}
                href={item.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.03 }}
                className="nav-link hover-underline"
              >
                {item.name}
              </motion.a>
            ))}
          </nav>

          {/* Right side actions */}
          <div className="flex items-center space-x-4">
            {/* Search */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.03 }}
            >
              <Button variant="ghost" size="sm" icon={<Search className="w-4 h-4" />} />
            </motion.div>

            {/* Notifications */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.03 }}
              className="relative"
            >
              <Button variant="ghost" size="sm" icon={<Bell className="w-4 h-4" />} />
              <Badge
                variant="default"
                size="sm"
                className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center p-0"
              >
                3
              </Badge>
            </motion.div>

            {/* Theme Toggle - Only render on client */}
            {isClient && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.03 }}
              >
                <ThemeToggle />
              </motion.div>
            )}

            {/* User Avatar */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.03 }}
            >
              <Avatar
                size="sm"
                fallback="JD"
                className="w-8 h-8 cursor-pointer"
              />
            </motion.div>

            {/* Mobile menu button */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.03 }}
              className="md:hidden"
            >
              <Button
                variant="ghost"
                size="sm"
                icon={isMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              />
            </motion.div>
          </div>
        </div>
      </div>
    </header>
  );
};

export { Header };