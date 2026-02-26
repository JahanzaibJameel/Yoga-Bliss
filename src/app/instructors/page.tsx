'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Avatar } from '../../components/ui/Avatar';
import { Tabs } from '../../components/ui/Tabs';
import { Star, Calendar, Award, Users, Play, Mail } from 'lucide-react';

const InstructorsPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = React.useState('all');

  const instructors = [
    {
      id: '1',
      name: 'Sarah Johnson',
      title: 'Senior Yoga Instructor',
      specialties: ['Vinyasa', 'Power Yoga', 'Meditation'],
      experience: '8 years',
      rating: 4.9,
      students: 1250,
      classes: 45,
      bio: 'Sarah brings a dynamic and compassionate approach to yoga, helping students find balance between strength and flexibility.',
      image: '/api/placeholder/400/400',
      certifications: ['RYT-500', 'Yoga Therapy', 'Prenatal Yoga'],
      languages: ['English', 'Spanish'],
      nextClass: 'Morning Vinyasa Flow - Tomorrow 7:00 AM'
    },
    {
      id: '2',
      name: 'Michael Chen',
      title: 'Hatha Yoga Specialist',
      specialties: ['Hatha', 'Yin Yoga', 'Restorative'],
      experience: '6 years',
      rating: 4.8,
      students: 980,
      classes: 38,
      bio: 'Michael focuses on alignment and mindful movement, creating a safe space for students to explore their practice.',
      image: '/api/placeholder/400/400',
      certifications: ['RYT-500', 'Yin Yoga', 'Meditation Teacher'],
      languages: ['English', 'Mandarin'],
      nextClass: 'Gentle Hatha - Today 6:00 PM'
    },
    {
      id: '3',
      name: 'Emma Davis',
      title: 'Power Yoga Expert',
      specialties: ['Power Yoga', 'Ashtanga', 'Fitness Yoga'],
      experience: '10 years',
      rating: 4.9,
      students: 1500,
      classes: 52,
      bio: 'Emma brings high energy and expertise to power yoga, helping students build strength and confidence.',
      image: '/api/placeholder/400/400',
      certifications: ['RYT-500', 'Ashtanga', 'Fitness Yoga'],
      languages: ['English'],
      nextClass: 'Power Yoga Challenge - Saturday 9:00 AM'
    },
    {
      id: '4',
      name: 'Lisa Park',
      title: 'Restorative Yoga Guide',
      specialties: ['Restorative', 'Yin Yoga', 'Meditation'],
      experience: '5 years',
      rating: 4.7,
      students: 750,
      classes: 32,
      bio: 'Lisa specializes in gentle, healing practices that help students find deep relaxation and stress relief.',
      image: '/api/placeholder/400/400',
      certifications: ['RYT-500', 'Restorative Yoga', 'Meditation'],
      languages: ['English', 'Korean'],
      nextClass: 'Restorative Yoga - Sunday 4:00 PM'
    }
  ];

  const categories = ['all', 'Vinyasa', 'Hatha', 'Power Yoga', 'Restorative', 'Meditation'];

  const filteredInstructors = selectedCategory === 'all' 
    ? instructors 
    : instructors.filter(instructor => 
        instructor.specialties.includes(selectedCategory)
      );

  const InstructorCard: React.FC<typeof instructors[0]> = (instructor) => (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
    >
      <Card variant="elevated" className="overflow-hidden group">
        <div className="relative h-64 bg-gradient-to-br from-purple-400 to-pink-400">
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
          <div className="absolute bottom-4 left-4 right-4 text-white">
            <h3 className="text-2xl font-bold mb-1">{instructor.name}</h3>
            <p className="text-sm opacity-90">{instructor.title}</p>
          </div>
        </div>
        
        <div className="p-6">
          {/* Bio */}
          <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-3">
            {instructor.bio}
          </p>

          {/* Specialties */}
          <div className="flex flex-wrap gap-2 mb-4">
            {instructor.specialties.map((specialty) => (
              <Badge key={specialty} variant="secondary" size="sm">
                {specialty}
              </Badge>
            ))}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mb-4 text-center">
            <div>
              <div className="flex items-center justify-center gap-1 text-yellow-500 dark:text-yellow-400 mb-1">
                <Star className="w-4 h-4 fill-current" />
                <span className="font-semibold">{instructor.rating}</span>
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400">Rating</div>
            </div>
            <div>
              <div className="font-semibold text-gray-900 dark:text-gray-100 mb-1">
                {instructor.students}
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400">Students</div>
            </div>
            <div>
              <div className="font-semibold text-gray-900 dark:text-gray-100 mb-1">
                {instructor.classes}
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400">Classes</div>
            </div>
          </div>

          {/* Next Class */}
          <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-3 mb-4">
            <div className="flex items-center gap-2 text-sm text-purple-700 dark:text-purple-300">
              <Calendar className="w-4 h-4" />
              <span className="font-medium">Next Class:</span>
            </div>
            <div className="text-xs text-purple-600 dark:text-purple-400 mt-1">
              {instructor.nextClass}
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-2">
            <Button
              variant="primary"
              size="sm"
              icon={<Play className="w-4 h-4" />}
              className="flex-1"
            >
              View Classes
            </Button>
            <Button
              variant="outline"
              size="sm"
              icon={<Mail className="w-4 h-4" />}
            />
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
            Expert Instructors
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Learn from world-class yoga teachers dedicated to your growth and well-being
          </p>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <Tabs
            tabs={categories.map(category => ({
              id: category,
              label: category === 'all' ? 'All Instructors' : category,
              content: null
            }))}
            activeTab={selectedCategory}
            onTabChange={setSelectedCategory}
            variant="pills"
            size="sm"
          />
        </motion.div>

        {/* Instructors Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredInstructors.map((instructor, index) => (
              <motion.div
                key={instructor.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
              >
                <InstructorCard {...instructor} />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-16 text-center"
        >
          <Card variant="elevated" className="p-8 bg-gradient-to-r from-purple-600 to-pink-600 text-white">
            <h2 className="text-3xl font-bold mb-4">
              Become an Instructor
            </h2>
            <p className="text-lg mb-6 opacity-90 max-w-2xl mx-auto">
              Join our community of expert yoga instructors and help transform lives through the power of yoga
            </p>
            <Button
              variant="secondary"
              size="lg"
              className="bg-white text-purple-600 hover:bg-gray-100"
            >
              Apply to Teach
            </Button>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default InstructorsPage;
