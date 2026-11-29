'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Glasses, Play, Users, Headphones, Smartphone, CheckCircle } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';

export default function VRYogaPage() {
  const experiences = [
    { id: 1, name: 'Himalayan Sunrise', description: 'Practice at dawn in the Himalayas', duration: '30 min', level: 'All Levels', participants: 124 },
    { id: 2, name: 'Tropical Beach Flow', description: 'Flow to the sound of ocean waves', duration: '45 min', level: 'Intermediate', participants: 89 },
    { id: 3, name: 'Zen Garden Meditation', description: 'Find peace in a virtual Japanese garden', duration: '20 min', level: 'Beginner', participants: 156 },
    { id: 4, name: 'Mountain Peak Challenge', description: 'Advanced flow with stunning views', duration: '60 min', level: 'Advanced', participants: 67 },
  ];

  const requirements = [
    { icon: Glasses, title: 'VR Headset', description: 'Oculus Quest 3, HTC Vive Pro, PlayStation VR2' },
    { icon: Smartphone, title: 'Mobile App', description: 'Download Yoga Bliss VR app' },
    { icon: Headphones, title: 'Audio', description: 'Spatial audio for immersive experience' },
    { icon: Users, title: 'Internet', description: 'Stable connection for multiplayer' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative py-20 px-4 bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 text-white overflow-hidden"
      >
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 left-10 w-72 h-72 bg-purple-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-pink-500 rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-center"
          >
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-white/10 backdrop-blur-sm rounded-full">
                <Glasses className="w-12 h-12" />
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">VR Yoga Experience</h1>
            <p className="text-xl md:text-2xl mb-8 text-purple-100 max-w-3xl mx-auto">
              Step into immersive virtual worlds and practice yoga like never before. Journey to breathtaking locations while your AI guides you through perfect poses.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="primary" size="lg" className="bg-white text-purple-900 hover:bg-gray-100">
                <Play className="w-5 h-5 mr-2" />
                Start VR Experience
              </Button>
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10">
                Watch Demo
              </Button>
            </div>
          </motion.div>
        </div>
      </motion.section>

      <div className="max-w-7xl mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold text-center mb-4">Virtual Environments</h2>
          <p className="text-center text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Choose from stunning locations around the world for your practice
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="overflow-hidden hover:shadow-xl transition-shadow cursor-pointer">
                <div className="h-40 bg-gradient-to-br from-purple-400 to-pink-400 relative">
                  <div className="absolute inset-0 bg-black/20"></div>
                  <div className="absolute bottom-2 left-2">
                    <Badge variant="primary" size="sm">{exp.level}</Badge>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold mb-2">{exp.name}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{exp.description}</p>
                  <div className="flex items-center justify-between text-xs text-gray-600 dark:text-gray-400">
                    <span>{exp.duration}</span>
                    <span className="flex items-center gap-1">
                      <Users className="w-3 h-3" />
                      {exp.participants}
                    </span>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold text-center mb-4">System Requirements</h2>
          <p className="text-center text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            What you'll need for the ultimate VR yoga experience
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {requirements.map((req, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="p-6 text-center">
                <div className="w-12 h-12 mx-auto mb-4 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center">
                  <req.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">{req.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">{req.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Card className="p-8 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 text-center">
            <h2 className="text-2xl font-bold mb-4">Ready to Enter the Virtual Studio?</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-2xl mx-auto">
              Join thousands of yogis practicing in immersive environments. Experience real-time pose correction, spatial audio, and multiplayer sessions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="primary" size="lg">
                <CheckCircle className="w-5 h-5 mr-2" />
                Get VR Access
              </Button>
              <Button variant="outline" size="lg">Learn More</Button>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
