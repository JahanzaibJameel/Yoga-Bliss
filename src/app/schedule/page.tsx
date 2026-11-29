'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, ChevronLeft, ChevronRight, Clock, Users, MapPin } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';

export default function SchedulePage() {
  const [currentDate, setCurrentDate] = React.useState(new Date());
  const [view, setView] = React.useState<'month' | 'week'>('week');

  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const timeSlots = ['6:00 AM', '8:00 AM', '10:00 AM', '12:00 PM', '2:00 PM', '4:00 PM', '6:00 PM', '8:00 PM'];

  const classes = [
    { id: 1, name: 'Morning Flow', instructor: 'Sarah Chen', time: '6:00 AM', duration: '60 min', level: 'Beginner', spots: 3, day: 1 },
    { id: 2, name: 'Power Vinyasa', instructor: 'Mike Johnson', time: '8:00 AM', duration: '75 min', level: 'Intermediate', spots: 0, day: 1 },
    { id: 3, name: 'Yin Yoga', instructor: 'Lisa Park', time: '6:00 PM', duration: '90 min', level: 'All Levels', spots: 5, day: 2 },
    { id: 4, name: 'Hatha Basics', instructor: 'Emma Wilson', time: '10:00 AM', duration: '45 min', level: 'Beginner', spots: 8, day: 3 },
    { id: 5, name: 'Restorative', instructor: 'Sarah Chen', time: '8:00 PM', duration: '60 min', level: 'All Levels', spots: 4, day: 4 },
  ];

  const getDayClasses = (dayIndex: number) => {
    return classes.filter(c => c.day === dayIndex);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
        >
          <div>
            <h1 className="text-3xl font-bold mb-2">My Schedule</h1>
            <p className="text-gray-600 dark:text-gray-400">Manage your upcoming classes</p>
          </div>
          <div className="flex gap-2">
            <Button variant={view === 'week' ? 'primary' : 'outline'} size="sm" onClick={() => setView('week')}>Week</Button>
            <Button variant={view === 'month' ? 'primary' : 'outline'} size="sm" onClick={() => setView('month')}>Month</Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="p-6 mb-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold">
                {currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
              </h2>
              <div className="flex gap-2">
                <Button variant="ghost" size="sm" icon={<ChevronLeft className="w-4 h-4" />} />
                <Button variant="ghost" size="sm">Today</Button>
                <Button variant="ghost" size="sm" icon={<ChevronRight className="w-4 h-4" />} />
              </div>
            </div>

            {view === 'week' && (
              <div className="grid grid-cols-7 gap-2">
                {daysOfWeek.map((day, index) => (
                  <div key={day} className="text-center">
                    <div className="font-medium mb-2">{day}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400 mb-4">{index + 8}/{new Date().getMonth()+1}</div>
                    <div className="space-y-2 min-h-[400px]">
                      {getDayClasses(index).map((cls) => (
                        <motion.div
                          key={cls.id}
                          whileHover={{ scale: 1.02 }}
                          className="p-2 bg-purple-100 dark:bg-purple-900/30 border border-purple-200 dark:border-purple-800 rounded-lg text-left cursor-pointer"
                        >
                          <p className="font-medium text-sm">{cls.name}</p>
                          <p className="text-xs text-gray-600 dark:text-gray-400 flex items-center gap-1 mt-1">
                            <Clock className="w-3 h-3" /> {cls.time}
                          </p>
                          <p className="text-xs text-gray-600 dark:text-gray-400">{cls.instructor}</p>
                          <Badge variant={cls.spots > 0 ? 'success' : 'error'} size="sm" className="mt-1">
                            {cls.spots > 0 ? `${cls.spots} spots` : 'Full'}
                          </Badge>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-4">Upcoming Classes</h2>
            <div className="space-y-3">
              {classes.map((cls) => (
                <div key={cls.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <div className="flex items-center gap-4">
                    <div className="text-center">
                      <p className="font-bold text-primary">{cls.time}</p>
                      <p className="text-xs text-gray-600 dark:text-gray-400">{cls.duration}</p>
                    </div>
                    <div>
                      <p className="font-semibold">{cls.name}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">with {cls.instructor}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="secondary" size="sm">{cls.level}</Badge>
                        <span className="text-xs text-gray-600 dark:text-gray-400 flex items-center gap-1">
                          <Users className="w-3 h-3" /> {cls.spots} spots left
                        </span>
                      </div>
                    </div>
                  </div>
                  <Button variant="primary" size="sm" disabled={cls.spots === 0}>
                    {cls.spots === 0 ? 'Waitlist' : 'Book'}
                  </Button>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
