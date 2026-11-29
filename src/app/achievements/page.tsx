'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Award, Star, Trophy, Target, Zap, Crown, Medal } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Progress } from '../../components/ui/Progress';
import { Tabs } from '../../components/ui/Tabs';

export default function AchievementsPage() {
  const [activeTab, setActiveTab] = React.useState('badges');

  const stats = [
    { label: 'Total Points', value: '2,450', icon: Zap, color: 'text-yellow-500' },
    { label: 'Badges Earned', value: '12/30', icon: Award, color: 'text-purple-500' },
    { label: 'Current Level', value: '8', icon: Crown, color: 'text-orange-500' },
    { label: 'Rank', value: '#47', icon: Trophy, color: 'text-green-500' },
  ];

  const badges = [
    { id: 1, name: 'First Step', description: 'Complete your first class', icon: Star, earned: true, rarity: 'common' },
    { id: 2, name: 'Early Bird', description: 'Attend 5 morning classes', icon: Zap, earned: true, rarity: 'rare' },
    { id: 3, name: 'Consistency King', description: '7-day streak', icon: Target, earned: true, rarity: 'rare' },
    { id: 4, name: 'Warrior Spirit', description: 'Complete 10 Power Yoga classes', icon: Medal, earned: true, rarity: 'epic' },
    { id: 5, name: 'Zen Master', description: '30-day meditation streak', icon: Crown, earned: false, rarity: 'legendary', progress: 60 },
    { id: 6, name: 'Flexibility Pro', description: 'Master all poses in beginner series', icon: Award, earned: false, rarity: 'epic', progress: 30 },
  ];

  const leaderboard = [
    { rank: 1, name: 'Sarah Chen', points: 3450, avatar: 'SC' },
    { rank: 2, name: 'Mike Johnson', points: 3200, avatar: 'MJ' },
    { rank: 3, name: 'Lisa Park', points: 2890, avatar: 'LP' },
    { rank: 4, name: 'John Doe', points: 2450, avatar: 'JD', isCurrentUser: true },
    { rank: 5, name: 'Emma Wilson', points: 2340, avatar: 'EW' },
  ];

  const tabs = [
    { id: 'badges', label: 'Badges' },
    { id: 'leaderboard', label: 'Leaderboard' },
    { id: 'challenges', label: 'Challenges' },
  ];

  const rarityColors = {
    common: 'from-gray-400 to-gray-500',
    rare: 'from-blue-400 to-blue-600',
    epic: 'from-purple-400 to-purple-600',
    legendary: 'from-yellow-400 to-orange-500'
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold mb-2">Achievements</h1>
          <p className="text-gray-600 dark:text-gray-400">Track your progress and compete with the community</p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
        >
          {stats.map((stat, index) => (
            <Card key={index} className="p-4">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg bg-gray-100 dark:bg-gray-800 ${stat.color}`}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</p>
                </div>
              </div>
            </Card>
          ))}
        </motion.div>

        {/* Level Progress */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-xl font-semibold">Level 8 Progress</h2>
                <p className="text-gray-600 dark:text-gray-400">550 / 1000 XP to Level 9</p>
              </div>
              <Badge variant="primary">Level 8</Badge>
            </div>
            <Progress value={55} className="h-3" />
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="p-6">
            <Tabs 
              tabs={[
                { id: 'badges', label: 'Badges', content: (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {badges.map((badge) => (
                      <Card
                        key={badge.id}
                        className={`p-4 ${badge.earned ? '' : 'opacity-60'} relative overflow-hidden`}
                      >
                        {badge.earned && (
                          <div className="absolute top-2 right-2">
                            <Badge variant="success" size="sm">Earned</Badge>
                          </div>
                        )}
                        <div className="flex items-start gap-3">
                          <div className={`p-3 rounded-xl bg-gradient-to-br ${rarityColors[badge.rarity]} text-white`}>
                            <badge.icon className="w-6 h-6" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold mb-1">{badge.name}</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{badge.description}</p>
                            <Badge variant="secondary" size="sm">{badge.rarity}</Badge>
                            {!badge.earned && badge.progress && (
                              <div className="mt-3">
                                <div className="flex justify-between text-xs mb-1">
                                  <span>Progress</span>
                                  <span>{badge.progress}%</span>
                                </div>
                                <Progress value={badge.progress} className="h-2" />
                              </div>
                            )}
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                ) },
                { id: 'leaderboard', label: 'Leaderboard', content: (
                  <div className="space-y-2">
                    {leaderboard.map((user) => (
                      <div
                        key={user.rank}
                        className={`flex items-center gap-4 p-4 rounded-lg ${
                          user.isCurrentUser
                            ? 'bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800'
                            : 'bg-gray-50 dark:bg-gray-800'
                        }`}
                      >
                        <div className="w-8 text-center font-bold">
                          {user.rank === 1 && <Trophy className="w-6 h-6 mx-auto text-yellow-500" />}
                          {user.rank === 2 && <Medal className="w-6 h-6 mx-auto text-gray-400" />}
                          {user.rank === 3 && <Medal className="w-6 h-6 mx-auto text-orange-600" />}
                          {user.rank > 3 && user.rank}
                        </div>
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-white font-medium">
                          {user.avatar}
                        </div>
                        <div className="flex-1">
                          <p className="font-medium">{user.name}</p>
                          {user.isCurrentUser && <p className="text-xs text-primary">You</p>}
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-primary">{user.points.toLocaleString()}</p>
                          <p className="text-xs text-gray-600 dark:text-gray-400">points</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) },
                { id: 'challenges', label: 'Challenges', content: (
                  <div className="space-y-4">
                    <Card className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="font-semibold">Daily Challenge</h3>
                        <Badge variant="warning">Ends in 12h</Badge>
                      </div>
                      <p className="text-gray-600 dark:text-gray-400 mb-3">Complete 3 classes today</p>
                      <Progress value={66} className="h-2 mb-2" />
                      <p className="text-sm text-gray-600 dark:text-gray-400">2 / 3 completed</p>
                    </Card>
                    <Card className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="font-semibold">Weekly Challenge</h3>
                        <Badge variant="primary">5 days left</Badge>
                      </div>
                      <p className="text-gray-600 dark:text-gray-400 mb-3">Attend classes for 7 days this week</p>
                      <Progress value={43} className="h-2 mb-2" />
                      <p className="text-sm text-gray-600 dark:text-gray-400">3 / 7 days</p>
                    </Card>
                  </div>
                ) },
              ]}
              activeTab={activeTab}
              onTabChange={setActiveTab}
            />
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
