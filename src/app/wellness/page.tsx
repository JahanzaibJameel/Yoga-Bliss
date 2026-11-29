'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Smile, Zap, Moon, Target, TrendingUp, Plus } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Progress } from '../../components/ui/Progress';

export default function WellnessPage() {
  const [mood, setMood] = React.useState('');
  const [energy, setEnergy] = React.useState(3);
  
  const moods = [
    { emoji: '😌', label: 'Calm', value: 'calm' },
    { emoji: '😊', label: 'Happy', value: 'happy' },
    { emoji: '😐', label: 'Neutral', value: 'neutral' },
    { emoji: '😔', label: 'Stressed', value: 'stressed' },
    { emoji: '😴', label: 'Tired', value: 'tired' },
  ];

  const wellnessGoals = [
    { id: 1, title: 'Daily Meditation', progress: 7, target: 7, unit: 'days' },
    { id: 2, title: 'Water Intake', progress: 6, target: 8, unit: 'glasses' },
    { id: 3, title: 'Sleep Hours', progress: 7.5, target: 8, unit: 'hours' },
    { id: 4, title: 'Steps', progress: 8500, target: 10000, unit: 'steps' },
  ];

  const tips = [
    { id: 1, title: 'Deep Breathing', description: 'Try 4-7-8 breathing for stress relief', category: 'Mind' },
    { id: 2, title: 'Hydration', description: 'Drink water first thing in the morning', category: 'Body' },
    { id: 3, title: 'Gentle Stretch', description: '5-minute stretch to wake up your body', category: 'Movement' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold mb-2">Wellness Tracker</h1>
          <p className="text-gray-600 dark:text-gray-400">Monitor your mind, body, and spirit</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {/* Daily Check-in */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card className="p-6">
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <Heart className="w-5 h-5 text-pink-500" />
                  Daily Check-in
                </h2>
                
                <div className="mb-6">
                  <p className="font-medium mb-3">How are you feeling today?</p>
                  <div className="flex gap-2 flex-wrap">
                    {moods.map((m) => (
                      <button
                        key={m.value}
                        onClick={() => setMood(m.value)}
                        className={`flex flex-col items-center p-3 rounded-lg transition-all ${
                          mood === m.value
                            ? 'bg-primary/10 border-2 border-primary'
                            : 'bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700'
                        }`}
                      >
                        <span className="text-2xl mb-1">{m.emoji}</span>
                        <span className="text-xs">{m.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mb-6">
                  <p className="font-medium mb-3">Energy Level: {energy}/5</p>
                  <div className="flex gap-2">
                    {[1,2,3,4,5].map((level) => (
                      <button
                        key={level}
                        onClick={() => setEnergy(level)}
                        className={`flex-1 py-2 rounded-lg transition-all ${
                          level <= energy
                            ? 'bg-yellow-400 text-white'
                            : 'bg-gray-200 dark:bg-gray-700'
                        }`}
                      >
                        <Zap className="w-4 h-4 mx-auto" />
                      </button>
                    ))}
                  </div>
                </div>

                <Button variant="primary">Save Check-in</Button>
              </Card>
            </motion.div>

            {/* Goals */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold flex items-center gap-2">
                    <Target className="w-5 h-5 text-green-500" />
                    Wellness Goals
                  </h2>
                  <Button variant="ghost" size="sm" icon={<Plus className="w-4 h-4" />}>Add Goal</Button>
                </div>
                <div className="space-y-4">
                  {wellnessGoals.map((goal) => (
                    <div key={goal.id}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">{goal.title}</span>
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                          {goal.progress} / {goal.target} {goal.unit}
                        </span>
                      </div>
                      <Progress value={(goal.progress / goal.target) * 100} className="h-2" />
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>
          </div>

          <div className="space-y-6">
            {/* Insights */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card className="p-6">
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-blue-500" />
                  This Week
                </h2>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Average Mood</span>
                    <Badge variant="success">Good</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Meditation</span>
                    <span className="text-sm font-medium">5/7 days</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Yoga Classes</span>
                    <span className="text-sm font-medium">4 classes</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Sleep Quality</span>
                    <Badge variant="primary">Good</Badge>
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* Tips */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Card className="p-6">
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <Moon className="w-5 h-5 text-purple-500" />
                  Daily Tips
                </h2>
                <div className="space-y-3">
                  {tips.map((tip) => (
                    <div key={tip.id} className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <div className="flex items-center justify-between mb-1">
                        <p className="font-medium text-sm">{tip.title}</p>
                        <Badge variant="secondary" size="sm">{tip.category}</Badge>
                      </div>
                      <p className="text-xs text-gray-600 dark:text-gray-400">{tip.description}</p>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
