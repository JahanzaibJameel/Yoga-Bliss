'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Avatar } from '../../components/ui/Avatar';
import { Tabs } from '../../components/ui/Tabs';
import { Input } from '../../components/ui/Input';
import { Search, Filter, Clock, Users, Star, Calendar } from 'lucide-react';

const ClassesPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = React.useState('');
  const [selectedCategory, setSelectedCategory] = React.useState('all');
  const [selectedLevel, setSelectedLevel] = React.useState('all');

  const classes = [
    {
      id: '1',
      title: 'Morning Vinyasa Flow',
      instructor: 'Sarah Johnson',
      level: 'Intermediate',
      category: 'Vinyasa',
      duration: '60 min',
      price: 25,
      rating: 4.8,
      spots: 8,
      maxStudents: 20,
      image: '/api/placeholder/400/300',
      description: 'Energizing morning flow to start your day with strength and flexibility',
      schedule: 'Mon, Wed, Fri - 7:00 AM',
      equipment: ['Yoga mat', 'Blocks', 'Strap']
    },
    {
      id: '2',
      title: 'Gentle Hatha',
      instructor: 'Michael Chen',
      level: 'Beginner',
      category: 'Hatha',
      duration: '45 min',
      price: 20,
      rating: 4.9,
      spots: 12,
      maxStudents: 15,
      image: '/api/placeholder/400/300',
      description: 'Perfect for beginners, focusing on basic poses and breathing',
      schedule: 'Tue, Thu - 6:00 PM',
      equipment: ['Yoga mat', 'Blanket']
    },
    {
      id: '3',
      title: 'Power Yoga Challenge',
      instructor: 'Emma Davis',
      level: 'Advanced',
      category: 'Power Yoga',
      duration: '75 min',
      price: 35,
      rating: 4.7,
      spots: 5,
      maxStudents: 12,
      image: '/api/placeholder/400/300',
      description: 'Intense workout for building strength and endurance',
      schedule: 'Sat - 9:00 AM',
      equipment: ['Yoga mat', 'Weights', 'Blocks']
    },
    {
      id: '4',
      title: 'Restorative Yoga',
      instructor: 'Lisa Park',
      level: 'All Levels',
      category: 'Restorative',
      duration: '90 min',
      price: 30,
      rating: 4.9,
      spots: 10,
      maxStudents: 16,
      image: '/api/placeholder/400/300',
      description: 'Deep relaxation and stress relief through supported poses',
      schedule: 'Sun - 4:00 PM',
      equipment: ['Yoga mat', 'Bolsters', 'Blankets', 'Blocks']
    }
  ];

  const categories = ['all', 'Vinyasa', 'Hatha', 'Power Yoga', 'Restorative', 'Yin'];
  const levels = ['all', 'Beginner', 'Intermediate', 'Advanced', 'All Levels'];

  const filteredClasses = classes.filter(cls => {
    const matchesSearch = cls.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         cls.instructor.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || cls.category === selectedCategory;
    const matchesLevel = selectedLevel === 'all' || cls.level === selectedLevel;
    
    return matchesSearch && matchesCategory && matchesLevel;
  });

  const ClassCard: React.FC<typeof classes[0]> = (classItem) => (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
    >
      <Card variant="elevated" className="overflow-hidden group">
        <div className="relative h-48 bg-gradient-to-br from-purple-400 to-pink-400">
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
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
            <div className="text-sm opacity-90 flex items-center gap-4">
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {classItem.duration}
              </span>
              <span className="flex items-center gap-1">
                <Users className="w-3 h-3" />
                {classItem.spots}/{classItem.maxStudents}
              </span>
            </div>
          </div>
        </div>
        
        <div className="p-6">
          <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-gray-100">
            {classItem.title}
          </h3>
          
          <div className="flex items-center gap-3 mb-3">
            <Avatar
              size="sm"
              fallback={classItem.instructor}
              className="w-8 h-8"
            />
            <span className="text-gray-600 dark:text-gray-400 text-sm">
              {classItem.instructor}
            </span>
          </div>

          <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-2">
            {classItem.description}
          </p>

          <div className="flex items-center justify-between mb-4">
            <Badge variant="secondary" size="sm">
              {classItem.level}
            </Badge>
            <span className="text-gray-600 dark:text-gray-400 text-sm">
              {classItem.schedule}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-2xl font-bold text-purple-600 dark:text-purple-400">
              ${classItem.price}
            </span>
            <Button
              variant="primary"
              size="sm"
              onClick={() => console.log('Book class:', classItem.id)}
            >
              Book Now
            </Button>
          </div>
        </div>
      </Card>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-purple-900">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-gray-100">
            Yoga Classes
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Discover the perfect class for your practice and skill level
          </p>
        </motion.div>

        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1">
              <Input
                placeholder="Search classes or instructors..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                icon={<Search className="w-5 h-5" />}
                className="w-full"
              />
            </div>
            <Button
              variant="outline"
              icon={<Filter className="w-5 h-5" />}
              className="md:w-auto"
            >
              Filters
            </Button>
          </div>

          {/* Category Tabs */}
          <Tabs
            tabs={categories.map(category => ({
              id: category,
              label: category === 'all' ? 'All Classes' : category,
              content: null
            }))}
            activeTab={selectedCategory}
            onTabChange={setSelectedCategory}
            variant="pills"
            size="sm"
            className="mb-6"
          />

          {/* Level Filter */}
          <div className="flex flex-wrap gap-2">
            {levels.map(level => (
              <Button
                key={level}
                variant={selectedLevel === level ? 'primary' : 'outline'}
                size="sm"
                onClick={() => setSelectedLevel(level)}
              >
                {level === 'all' ? 'All Levels' : level}
              </Button>
            ))}
          </div>
        </motion.div>

        {/* Classes Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {filteredClasses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredClasses.map((classItem, index) => (
                <motion.div
                  key={classItem.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                >
                  <ClassCard {...classItem} />
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600 dark:text-gray-400 text-lg">
                No classes found matching your criteria.
              </p>
              <Button
                variant="outline"
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('all');
                  setSelectedLevel('all');
                }}
                className="mt-4"
              >
                Clear Filters
              </Button>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default ClassesPage;
