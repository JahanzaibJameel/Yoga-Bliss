'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Avatar } from '../components/ui/Avatar';
import { LoadingSpinner } from '../components/ui/LoadingSpinner';
import { Progress } from '../components/ui/Progress';
import { EmptyState } from '../components/ui/EmptyState';
import { Search, Calendar, Users, Star, TrendingUp, Award, Heart, Play } from 'lucide-react';

const HomePage: React.FC = () => {
  const [isLoading, setIsLoading] = React.useState(false);

  const featuredClasses = [
    {
      id: '1',
      title: 'Morning Vinyasa Flow',
      instructor: 'Sarah Johnson',
      level: 'Intermediate',
      duration: '60 min',
      price: 25,
      rating: 4.8,
      spots: 8,
      image: '/api/placeholder/400/300',
      category: 'Vinyasa'
    },
    {
      id: '2',
      title: 'Gentle Hatha',
      instructor: 'Michael Chen',
      level: 'Beginner',
      duration: '45 min',
      price: 20,
      rating: 4.9,
      spots: 12,
      image: '/api/placeholder/400/300',
      category: 'Hatha'
    },
    {
      id: '3',
      title: 'Power Yoga Challenge',
      instructor: 'Emma Davis',
      level: 'Advanced',
      duration: '75 min',
      price: 35,
      rating: 4.7,
      spots: 5,
      image: '/api/placeholder/400/300',
      category: 'Power Yoga'
    }
  ];

  const stats = [
    { label: 'Active Users', value: '50K+', icon: Users, color: 'fg-primary' },
    { label: 'Classes Completed', value: '1M+', icon: Calendar, color: 'fg-primary' },
    { label: 'Expert Instructors', value: '200+', icon: Award, color: 'fg-primary' },
    { label: 'User Satisfaction', value: '98%', icon: Heart, color: 'fg-primary' }
  ];

  return (
    <div className="min-h-screen bg-bg">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden py-20 px-4"
      >
        <div className="max-w-7xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-7xl font-bold mb-6"
          >
            Transform Your Life with Yoga
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-xl md:text-2xl text-fg-muted mb-8 max-w-3xl mx-auto"
          >
            Join millions finding inner peace, strength, and balance through our yoga platform
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button
              variant="primary"
              size="lg"
              icon={<Play className="w-5 h-5" />}
              onClick={() => setIsLoading(true)}
            >
              Start Free Trial
            </Button>
            <Button
              variant="secondary"
              size="lg"
              icon={<Search className="w-5 h-5" />}
            >
              Explore Classes
            </Button>
          </motion.div>
        </div>
      </motion.section>

      {/* Stats Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="py-16 px-4 bg-gray-50 dark:bg-gray-900"
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-12 h-12 mx-auto mb-4 rounded-2xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                  <stat.icon className="w-6 h-6" />
                </div>
                <div className="text-3xl font-bold mb-2">
                  {stat.value}
                </div>
                <div className="text-fg-muted">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Featured Classes */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="py-20 px-4"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4">Featured Classes</h2>
            <p className="text-fg-muted max-w-2xl mx-auto">
              Discover our most popular yoga sessions led by world-class instructors
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredClasses.map((classItem, index) => (
              <motion.div
                key={classItem.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -4 }}
              >
                <Card variant="elevated" className="overflow-hidden">
                  <div className="relative h-48 bg-gradient-to-br from-purple-100 to-pink-100">
                    <div className="absolute inset-0 bg-black/10 transition-colors group-hover:bg-black/20" />
                    <div className="absolute top-4 right-4">
                      <Badge variant="default" size="sm">
                        {classItem.category}
                      </Badge>
                    </div>
                    <div className="absolute bottom-4 left-4 text-white">
                      <div className="flex items-center gap-2 mb-2">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-medium">{classItem.rating}</span>
                      </div>
                      <div className="text-sm opacity-90">{classItem.duration}</div>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-2 text-fg">
                      {classItem.title}
                    </h3>
                    
                    <div className="flex items-center gap-3 mb-4">
                      <Avatar
                        size="sm"
                        fallback={classItem.instructor}
                        className="w-8 h-8"
                      />
                      <span className="text-fg-muted text-sm">
                        {classItem.instructor}
                      </span>
                    </div>

                    <div className="flex items-center justify-between mb-4">
                      <Badge variant="secondary" size="sm">
                        {classItem.level}
                      </Badge>
                      <span className="text-fg-muted text-sm">
                        {classItem.spots} spots left
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-xl font-bold fg-primary">$${classItem.price}</span>
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => setIsLoading(true)}
                      >
                        Book Now
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="py-20 px-4 bg-gray-50 dark:bg-gray-900"
      >
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold mb-6"
          >
            Ready to Start Your Journey?
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl mb-8"
          >
            Join thousands of students transforming their lives through yoga
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <Button
              variant="primary"
              size="lg"
              onClick={() => setIsLoading(true)}
              className="bg-primary text-white hover:bg-purple-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              Get Started Free
            </Button>
          </motion.div>
        </div>
      </motion.section>

      {/* Loading State */}
      {isLoading && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <LoadingSpinner size="lg" />
        </div>
      )}
    </div>
  );
};

export default HomePage;