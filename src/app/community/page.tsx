'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Avatar } from '../../components/ui/Avatar';
import { Input } from '../../components/ui/Input';
import { Tabs } from '../../components/ui/Tabs';
import { 
  Heart, 
  MessageCircle, 
  Share2, 
  Users, 
  Calendar, 
  Award,
  Search,
  Filter,
  TrendingUp,
  Clock
} from 'lucide-react';

const CommunityPage: React.FC = () => {
  const [activeTab, setActiveTab] = React.useState('feed');
  const [searchTerm, setSearchTerm] = React.useState('');

  const posts = [
    {
      id: '1',
      author: 'Emma Wilson',
      avatar: 'EW',
      time: '2 hours ago',
      content: 'Just completed my 30-day yoga challenge! Feeling stronger and more centered than ever. Thank you to this amazing community for the support! 🧘‍♀️✨',
      likes: 45,
      comments: 12,
      shares: 3,
      image: '/api/placeholder/600/400',
      tags: ['challenge', 'achievement', 'gratitude']
    },
    {
      id: '2',
      author: 'Michael Chen',
      avatar: 'MC',
      time: '5 hours ago',
      content: 'Morning meditation session was incredible today. The sunrise during our practice was absolutely breathtaking. Nature really enhances the experience! 🌅',
      likes: 32,
      comments: 8,
      shares: 2,
      tags: ['meditation', 'nature', 'morning']
    },
    {
      id: '3',
      author: 'Sarah Johnson',
      avatar: 'SJ',
      time: '1 day ago',
      content: 'New yoga pose unlocked! Been working on this handstand for months. Persistence pays off! Who else is working on inversions?',
      likes: 67,
      comments: 23,
      shares: 5,
      image: '/api/placeholder/600/400',
      tags: ['progress', 'handstand', 'inversions']
    }
  ];

  const events = [
    {
      id: '1',
      title: 'Virtual Yoga Retreat',
      date: 'March 15-17, 2024',
      time: '10:00 AM - 4:00 PM',
      participants: 45,
      maxParticipants: 100,
      type: 'workshop',
      description: '3-day immersive virtual retreat focusing on deepening your practice'
    },
    {
      id: '2',
      title: 'Community Meditation Circle',
      date: 'Every Sunday',
      time: '8:00 PM - 9:00 PM',
      participants: 28,
      maxParticipants: 50,
      type: 'regular',
      description: 'Weekly guided meditation session for all levels'
    },
    {
      id: '3',
      title: 'Yoga Challenge Kickoff',
      date: 'April 1, 2024',
      time: '6:00 AM - 7:00 AM',
      participants: 89,
      maxParticipants: 200,
      type: 'challenge',
      description: 'Start your 30-day yoga journey with the community'
    }
  ];

  const challenges = [
    {
      id: '1',
      title: '30-Day Sun Salutation',
      progress: 18,
      total: 30,
      participants: 234,
      difficulty: 'Intermediate',
      badge: '🌅'
    },
    {
      id: '2',
      title: 'Meditation Streak',
      progress: 7,
      total: 21,
      participants: 156,
      difficulty: 'Beginner',
      badge: '🧘'
    },
    {
      id: '3',
      title: 'Balance Master',
      progress: 12,
      total: 15,
      participants: 89,
      difficulty: 'Advanced',
      badge: '⚖️'
    }
  ];

  const PostCard: React.FC<typeof posts[0]> = (post) => (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
    >
      <Card variant="elevated" className="overflow-hidden">
        <div className="p-6">
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <Avatar
                size="md"
                fallback={post.avatar}
                className="w-10 h-10"
              />
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-gray-100">
                  {post.author}
                </h4>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {post.time}
                </p>
              </div>
            </div>
            <Button variant="ghost" size="sm" icon={<Share2 className="w-4 h-4" />} />
          </div>

          {/* Content */}
          <p className="text-gray-700 dark:text-gray-300 mb-4">
            {post.content}
          </p>

          {/* Image */}
          {post.image && (
            <div className="mb-4 rounded-lg overflow-hidden bg-gradient-to-br from-purple-400 to-pink-400 h-64" />
          )}

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {post.tags.map((tag) => (
              <Badge key={tag} variant="secondary" size="sm">
                #{tag}
              </Badge>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-4">
              <button className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-red-500 transition-colors">
                <Heart className="w-5 h-5" />
                <span className="text-sm">{post.likes}</span>
              </button>
              <button className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-blue-500 transition-colors">
                <MessageCircle className="w-5 h-5" />
                <span className="text-sm">{post.comments}</span>
              </button>
              <button className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-green-500 transition-colors">
                <Share2 className="w-5 h-5" />
                <span className="text-sm">{post.shares}</span>
              </button>
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );

  const EventCard: React.FC<typeof events[0]> = (event) => (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
    >
      <Card variant="elevated" className="overflow-hidden">
        <div className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                {event.title}
              </h3>
              <Badge variant={event.type === 'workshop' ? 'default' : event.type === 'challenge' ? 'warning' : 'secondary'} size="sm">
                {event.type}
              </Badge>
            </div>
            <Button variant="primary" size="sm">
              Join
            </Button>
          </div>

          <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">
            {event.description}
          </p>

          <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>{event.date}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>{event.time}</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              <span>{event.participants}/{event.maxParticipants} participants</span>
            </div>
          </div>

          {/* Progress bar */}
          <div className="mt-4">
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div 
                className="bg-purple-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${(event.participants / event.maxParticipants) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );

  const ChallengeCard: React.FC<typeof challenges[0]> = (challenge) => (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
    >
      <Card variant="elevated" className="overflow-hidden">
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <span className="text-2xl">{challenge.badge}</span>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-gray-100">
                  {challenge.title}
                </h3>
                <Badge variant="secondary" size="sm">
                  {challenge.difficulty}
                </Badge>
              </div>
            </div>
            <TrendingUp className="w-5 h-5 text-green-500" />
          </div>

          {/* Progress */}
          <div className="mb-4">
            <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mb-2">
              <span>Progress</span>
              <span>{challenge.progress}/{challenge.total} days</span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
              <div 
                className="bg-gradient-to-r from-purple-500 to-pink-500 h-3 rounded-full transition-all duration-300"
                style={{ width: `${(challenge.progress / challenge.total) * 100}%` }}
              />
            </div>
          </div>

          <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              <span>{challenge.participants} participants</span>
            </div>
            <Button variant="secondary" size="sm">
              Join Challenge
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
            Yoga Community
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Connect, share, and grow with fellow yoga enthusiasts from around the world
          </p>
        </motion.div>

        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <Input
                placeholder="Search posts, events, or people..."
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
        </motion.div>

        {/* Main Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Tabs
            tabs={[
              { id: 'feed', label: 'Community Feed', content: null },
              { id: 'events', label: 'Events', content: null },
              { id: 'challenges', label: 'Challenges', content: null }
            ]}
            activeTab={activeTab}
            onTabChange={setActiveTab}
            variant="default"
            size="md"
          />

          {/* Tab Content */}
          <div className="mt-8">
            {activeTab === 'feed' && (
              <div className="space-y-6">
                {/* Create Post */}
                <Card variant="elevated" className="p-6">
                  <div className="flex gap-4">
                    <Avatar size="md" fallback="YO" className="w-10 h-10" />
                    <div className="flex-1">
                      <Input
                        placeholder="Share your yoga journey..."
                        className="mb-4"
                      />
                      <div className="flex justify-between">
                        <div className="flex gap-2">
                          <Button variant="secondary" size="sm">
                            Add Photo
                          </Button>
                          <Button variant="secondary" size="sm">
                            Add Tag
                          </Button>
                        </div>
                        <Button variant="primary" size="sm">
                          Post
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>

                {/* Posts */}
                {posts.map((post, index) => (
                  <motion.div
                    key={post.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * index }}
                  >
                    <PostCard {...post} />
                  </motion.div>
                ))}
              </div>
            )}

            {activeTab === 'events' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {events.map((event, index) => (
                  <motion.div
                    key={event.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * index }}
                  >
                    <EventCard {...event} />
                  </motion.div>
                ))}
              </div>
            )}

            {activeTab === 'challenges' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {challenges.map((challenge, index) => (
                  <motion.div
                    key={challenge.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * index }}
                  >
                    <ChallengeCard {...challenge} />
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default CommunityPage;
