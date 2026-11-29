'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Star, Gift, Target, Clock, Users, ChevronRight } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Progress } from '../../components/ui/Progress';

export default function GamificationPage() {
  const challenges = [
    { id: 1, title: 'Morning Warrior', description: 'Attend 5 morning classes this week', progress: 3, target: 5, reward: 150, timeLeft: '3 days', type: 'weekly' },
    { id: 2, title: 'Flexibility Focus', description: 'Practice 10 different poses', progress: 7, target: 10, reward: 100, timeLeft: '5 days', type: 'weekly' },
    { id: 3, title: 'Daily Zen', description: 'Complete daily meditation for 7 days', progress: 4, target: 7, reward: 75, timeLeft: '4 days', type: 'weekly' },
  ];

  const rewards = [
    { id: 1, name: 'Yoga Mat', cost: 500, image: '🧘', available: true },
    { id: 2, name: 'Water Bottle', cost: 300, image: '💧', available: true },
    { id: 3, name: 'Meditation Cushion', cost: 800, image: '🛏️', available: false },
    { id: 4, name: 'Class Pass Discount', cost: 250, image: '🎫', available: true },
  ];

  const leaderboard = [
    { rank: 1, name: 'Sarah Chen', points: 3450, avatar: 'SC' },
    { rank: 2, name: 'Mike Johnson', points: 3200, avatar: 'MJ' },
    { rank: 3, name: 'Lisa Park', points: 2890, avatar: 'LP' },
    { rank: 4, name: 'John Doe', points: 2450, avatar: 'JD', isCurrentUser: true },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold mb-2 flex items-center gap-2">
            <Trophy className="w-8 h-8 text-yellow-500" />
            Gamification Hub
          </h1>
          <p className="text-gray-600 dark:text-gray-400">Earn points, complete challenges, and redeem rewards</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {/* Points Overview */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card className="p-6 bg-gradient-to-r from-purple-500 to-pink-500 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-purple-100 mb-1">Your Points</p>
                    <p className="text-4xl font-bold">2,450</p>
                    <p className="text-purple-100 mt-2">Level 8 • 550 XP to next level</p>
                  </div>
                  <Trophy className="w-16 h-16 text-yellow-300" />
                </div>
                <Progress value={55} className="h-2 mt-4 bg-white/20" />
              </Card>
            </motion.div>

            {/* Active Challenges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="p-6">
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <Target className="w-5 h-5 text-red-500" />
                  Active Challenges
                </h2>
                <div className="space-y-4">
                  {challenges.map((challenge) => (
                    <div key={challenge.id} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="font-semibold">{challenge.title}</h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{challenge.description}</p>
                        </div>
                        <Badge variant="warning" size="sm">{challenge.timeLeft} left</Badge>
                      </div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm">Progress: {challenge.progress}/{challenge.target}</span>
                        <span className="text-sm font-medium text-primary">+{challenge.reward} pts</span>
                      </div>
                      <Progress value={(challenge.progress / challenge.target) * 100} className="h-2 mb-3" />
                      <Button variant="primary" size="sm" disabled={challenge.progress >= challenge.target}>
                        {challenge.progress >= challenge.target ? 'Completed' : 'Track Progress'}
                      </Button>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>

            {/* Rewards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card className="p-6">
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <Gift className="w-5 h-5 text-green-500" />
                  Rewards Marketplace
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {rewards.map((reward) => (
                    <div key={reward.id} className={`p-4 border rounded-lg ${reward.available ? 'border-gray-200 dark:border-gray-700' : 'border-gray-300 dark:border-gray-600 opacity-50'}`}>
                      <div className="flex items-center gap-3 mb-3">
                        <div className="text-3xl">{reward.image}</div>
                        <div className="flex-1">
                          <h3 className="font-semibold">{reward.name}</h3>
                          <p className="text-sm text-primary font-medium">{reward.cost} pts</p>
                        </div>
                      </div>
                      <Button
                        variant={reward.available && reward.cost <= 2450 ? 'primary' : 'outline'}
                        size="sm"
                        fullWidth
                        disabled={!reward.available || reward.cost > 2450}
                      >
                        {!reward.available ? 'Out of Stock' : reward.cost > 2450 ? 'Not Enough' : 'Redeem'}
                      </Button>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>
          </div>

          <div className="space-y-6">
            {/* Leaderboard */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="p-6">
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-yellow-500" />
                  Top Players
                </h2>
                <div className="space-y-3">
                  {leaderboard.map((user) => (
                    <div key={user.rank} className="flex items-center gap-3">
                      <div className="w-6 text-center">
                        {user.rank === 1 && <Star className="w-5 h-5 mx-auto text-yellow-500" />}
                        {user.rank === 2 && <span className="font-bold text-gray-400">2</span>}
                        {user.rank === 3 && <span className="font-bold text-orange-600">3</span>}
                        {user.rank > 3 && <span className="text-gray-600 dark:text-gray-400">{user.rank}</span>}
                      </div>
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-white text-xs font-medium">
                        {user.avatar}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">{user.name}</p>
                        {user.isCurrentUser && <p className="text-xs text-primary">You</p>}
                      </div>
                      <span className="text-sm font-bold text-primary">{user.points}</span>
                    </div>
                  ))}
                </div>
                <Button variant="ghost" size="sm" fullWidth className="mt-4">
                  View Full Leaderboard <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </Card>
            </motion.div>

            {/* Quick Stats */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card className="p-6">
                <h2 className="text-xl font-semibold mb-4">Your Stats</h2>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-blue-500" />
                      <span className="text-sm">Classes This Month</span>
                    </div>
                    <span className="font-semibold">12</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-green-500" />
                      <span className="text-sm">Community Posts</span>
                    </div>
                    <span className="font-semibold">8</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Star className="w-4 h-4 text-yellow-500" />
                      <span className="text-sm">Achievements</span>
                    </div>
                    <span className="font-semibold">12/30</span>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
