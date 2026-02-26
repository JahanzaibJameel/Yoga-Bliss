'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Avatar } from '../../components/ui/Avatar';
import { Progress } from '../../components/ui/Progress';
import { Tabs } from '../../components/ui/Tabs';
import { 
  Calendar,
  TrendingUp,
  Award,
  Clock,
  Target,
  Activity,
  Heart,
  Users,
  Play,
  BookOpen,
  Zap,
  Flame,
  Star
} from 'lucide-react';

const DashboardPage: React.FC = () => {
  const [activeTab, setActiveTab] = React.useState('overview');

  const userStats = {
    totalClasses: 47,
    totalMinutes: 2340,
    currentStreak: 12,
    longestStreak: 28,
    favoriteStyle: 'Vinyasa',
    level: 'Intermediate',
    nextGoal: 15,
    completedGoals: 8
  };

  const recentClasses = [
    {
      id: '1',
      title: 'Morning Vinyasa Flow',
      instructor: 'Sarah Johnson',
      date: '2024-02-26',
      duration: 60,
      completed: true,
      rating: 5
    },
    {
      id: '2',
      title: 'Gentle Hatha',
      instructor: 'Michael Chen',
      date: '2024-02-25',
      duration: 45,
      completed: true,
      rating: 4
    },
    {
      id: '3',
      title: 'Power Yoga Challenge',
      instructor: 'Emma Davis',
      date: '2024-02-24',
      duration: 75,
      completed: true,
      rating: 5
    }
  ];

  const upcomingClasses = [
    {
      id: '1',
      title: 'Restorative Yoga',
      instructor: 'Lisa Park',
      date: '2024-02-27',
      time: '6:00 PM',
      duration: 90,
      booked: true
    },
    {
      id: '2',
      title: 'Meditation & Mindfulness',
      instructor: 'Sarah Johnson',
      date: '2024-02-28',
      time: '8:00 AM',
      duration: 30,
      booked: true
    }
  ];

  const achievements = [
    {
      id: '1',
      title: 'Early Bird',
      description: 'Complete 10 morning classes',
      icon: '🌅',
      progress: 8,
      total: 10,
      unlocked: false
    },
    {
      id: '2',
      title: 'Consistency King',
      description: '30-day practice streak',
      icon: '👑',
      progress: 12,
      total: 30,
      unlocked: false
    },
    {
      id: '3',
      title: 'Yoga Explorer',
      description: 'Try 5 different yoga styles',
      icon: '🧭',
      progress: 5,
      total: 5,
      unlocked: true
    },
    {
      id: '4',
      title: 'Master of Balance',
      description: 'Complete 20 balance-focused classes',
      icon: '⚖️',
      progress: 15,
      total: 20,
      unlocked: false
    }
  ];

  const weeklyProgress = [
    { day: 'Mon', minutes: 45 },
    { day: 'Tue', minutes: 30 },
    { day: 'Wed', minutes: 60 },
    { day: 'Thu', minutes: 0 },
    { day: 'Fri', minutes: 75 },
    { day: 'Sat', minutes: 90 },
    { day: 'Sun', minutes: 30 }
  ];

  const StatCard: React.FC<{ icon: React.ReactNode; label: string; value: string | number; color?: string }> = ({ 
    icon, label, value, color = 'text-purple-600' 
  }) => (
    <motion.div
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.2 }}
    >
      <Card variant="elevated" className="p-6 text-center">
        <div className={`w-12 h-12 mx-auto mb-4 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center ${color}`}>
          {icon}
        </div>
        <div className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
          {value}
        </div>
        <div className="text-sm text-gray-600 dark:text-gray-400">
          {label}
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
          className="mb-8"
        >
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                Welcome back, Yoga Enthusiast!
              </h1>
              <p className="text-gray-600 dark:text-gray-300">
                Track your progress and continue your yoga journey
              </p>
            </div>
            <Avatar
              size="lg"
              fallback="YE"
              className="w-16 h-16"
            />
          </div>
        </motion.div>

        {/* Stats Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8"
        >
          <StatCard
            icon={<Activity className="w-6 h-6" />}
            label="Total Classes"
            value={userStats.totalClasses}
          />
          <StatCard
            icon={<Clock className="w-6 h-6" />}
            label="Total Minutes"
            value={userStats.totalMinutes}
          />
          <StatCard
            icon={<Flame className="w-6 h-6 text-orange-600" />}
            label="Current Streak"
            value={`${userStats.currentStreak} days`}
            color="text-orange-600"
          />
          <StatCard
            icon={<Award className="w-6 h-6 text-yellow-600" />}
            label="Achievements"
            value={`${userStats.completedGoals}/15`}
            color="text-yellow-600"
          />
        </motion.div>

        {/* Main Content Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Tabs
            tabs={[
              { id: 'overview', label: 'Overview', content: null },
              { id: 'progress', label: 'Progress', content: null },
              { id: 'achievements', label: 'Achievements', content: null },
              { id: 'schedule', label: 'Schedule', content: null }
            ]}
            activeTab={activeTab}
            onTabChange={setActiveTab}
            variant="default"
            size="md"
          />

          {/* Tab Content */}
          <div className="mt-8">
            {activeTab === 'overview' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Recent Classes */}
                <Card variant="elevated" className="p-6">
                  <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-gray-100">
                    Recent Classes
                  </h3>
                  <div className="space-y-4">
                    {recentClasses.map((classItem, index) => (
                      <motion.div
                        key={classItem.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 * index }}
                        className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center">
                            <Play className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                          </div>
                          <div>
                            <h4 className="font-medium text-gray-900 dark:text-gray-100">
                              {classItem.title}
                            </h4>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              {classItem.instructor} • {classItem.duration} min
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center gap-1 text-yellow-500">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`w-4 h-4 ${i < classItem.rating ? 'fill-current' : ''}`}
                              />
                            ))}
                          </div>
                          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                            {classItem.date}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                  <Button variant="outline" className="w-full mt-4">
                    View All Classes
                  </Button>
                </Card>

                {/* Weekly Progress */}
                <Card variant="elevated" className="p-6">
                  <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-gray-100">
                    Weekly Progress
                  </h3>
                  <div className="space-y-4">
                    {weeklyProgress.map((day, index) => (
                      <motion.div
                        key={day.day}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 * index }}
                        className="flex items-center gap-4"
                      >
                        <div className="w-12 text-sm font-medium text-gray-600 dark:text-gray-400">
                          {day.day}
                        </div>
                        <div className="flex-1">
                          <Progress
                            value={day.minutes}
                            max={100}
                            size="sm"
                            showLabel={false}
                          />
                        </div>
                        <div className="w-16 text-sm text-right text-gray-600 dark:text-gray-400">
                          {day.minutes > 0 && `${day.minutes} min`}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                  <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        Total this week
                      </span>
                      <span className="text-lg font-semibold text-purple-600 dark:text-purple-400">
                        {weeklyProgress.reduce((sum, day) => sum + day.minutes, 0)} min
                      </span>
                    </div>
                  </div>
                </Card>
              </div>
            )}

            {activeTab === 'progress' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Level Progress */}
                <Card variant="elevated" className="p-6">
                  <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-gray-100">
                    Level Progress
                  </h3>
                  <div className="text-center mb-6">
                    <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                      {userStats.level}
                    </div>
                    <h4 className="text-lg font-medium text-gray-900 dark:text-gray-100">
                      {userStats.level} Yogi
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {userStats.totalClasses} classes completed
                    </p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Progress to Advanced</span>
                      <span>65%</span>
                    </div>
                    <Progress value={65} size="md" />
                  </div>
                </Card>

                {/* Goals */}
                <Card variant="elevated" className="p-6">
                  <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-gray-100">
                    Current Goals
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <div className="flex items-center gap-3">
                        <Target className="w-5 h-5 text-purple-600" />
                        <div>
                          <h4 className="font-medium text-gray-900 dark:text-gray-100">
                            Monthly Challenge
                          </h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            20 classes this month
                          </p>
                        </div>
                      </div>
                      <Badge variant="default" size="sm">
                        15/20
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <div className="flex items-center gap-3">
                        <Zap className="w-5 h-5 text-yellow-600" />
                        <div>
                          <h4 className="font-medium text-gray-900 dark:text-gray-100">
                            Streak Master
                          </h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            Beat your longest streak
                          </p>
                        </div>
                      </div>
                      <Badge variant="warning" size="sm">
                        12/28 days
                      </Badge>
                    </div>
                  </div>
                </Card>
              </div>
            )}

            {activeTab === 'achievements' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {achievements.map((achievement, index) => (
                  <motion.div
                    key={achievement.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * index }}
                  >
                    <Card variant="elevated" className={`p-6 ${achievement.unlocked ? 'bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20' : ''}`}>
                      <div className="text-center">
                        <div className={`text-4xl mb-4 ${achievement.unlocked ? '' : 'grayscale opacity-50'}`}>
                          {achievement.icon}
                        </div>
                        <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-gray-100">
                          {achievement.title}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                          {achievement.description}
                        </p>
                        {!achievement.unlocked && (
                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span>Progress</span>
                              <span>{achievement.progress}/{achievement.total}</span>
                            </div>
                            <Progress
                              value={achievement.progress}
                              max={achievement.total}
                              size="sm"
                              showLabel={false}
                            />
                          </div>
                        )}
                        {achievement.unlocked && (
                          <Badge variant="default" size="sm">
                            Unlocked
                          </Badge>
                        )}
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}

            {activeTab === 'schedule' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Upcoming Classes */}
                <Card variant="elevated" className="p-6">
                  <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-gray-100">
                    Upcoming Classes
                  </h3>
                  <div className="space-y-4">
                    {upcomingClasses.map((classItem, index) => (
                      <motion.div
                        key={classItem.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 * index }}
                        className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                            <Calendar className="w-5 h-5 text-green-600 dark:text-green-400" />
                          </div>
                          <div>
                            <h4 className="font-medium text-gray-900 dark:text-gray-100">
                              {classItem.title}
                            </h4>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              {classItem.instructor} • {classItem.time}
                            </p>
                          </div>
                        </div>
                        <Badge variant={classItem.booked ? 'default' : 'secondary'} size="sm">
                          {classItem.booked ? 'Booked' : 'Available'}
                        </Badge>
                      </motion.div>
                    ))}
                  </div>
                  <Button variant="primary" className="w-full mt-4">
                    Book More Classes
                  </Button>
                </Card>

                {/* Quick Actions */}
                <Card variant="elevated" className="p-6">
                  <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-gray-100">
                    Quick Actions
                  </h3>
                  <div className="space-y-3">
                    <Button variant="primary" icon={<Play className="w-4 h-4" />} className="w-full justify-start">
                      Start Quick Practice
                    </Button>
                    <Button variant="outline" icon={<BookOpen className="w-4 h-4" />} className="w-full justify-start">
                      Browse Class Library
                    </Button>
                    <Button variant="outline" icon={<Users className="w-4 h-4" />} className="w-full justify-start">
                      Find Practice Partners
                    </Button>
                    <Button variant="outline" icon={<Heart className="w-4 h-4" />} className="w-full justify-start">
                      Update Preferences
                    </Button>
                  </div>
                </Card>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default DashboardPage;
