'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Bot, Send, User, Sparkles, Calendar, BookOpen } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Avatar } from '../../components/ui/Avatar';

export default function AICoachPage() {
  const [message, setMessage] = React.useState('');
  const [messages, setMessages] = React.useState([
    {
      id: 1,
      type: 'ai',
      content: "Namaste! I'm your AI Yoga Coach. How can I help you today? I can create personalized sequences, adjust poses for your level, or answer any yoga-related questions.",
      timestamp: new Date()
    }
  ]);
  const [isTyping, setIsTyping] = React.useState(false);

  const suggestions = [
    "Create a 20-minute morning flow for beginners",
    "Recommend poses for lower back pain",
    "Build a sequence for stress relief",
    "What should I practice today based on my energy?"
  ];

  const handleSend = async () => {
    if (!message.trim()) return;
    
    const userMessage = {
      id: messages.length + 1,
      type: 'user',
      content: message,
      timestamp: new Date()
    };
    
    setMessages([...messages, userMessage]);
    setMessage('');
    setIsTyping(true);
    
    setTimeout(() => {
      const aiMessage = {
        id: messages.length + 2,
        type: 'ai',
        content: "Great question! Let me create a personalized recommendation for you. Based on your needs, I'd suggest starting with gentle warm-up poses like Cat-Cow and Child's Pose, then building into your practice. Would you like me to create a full sequence with timing and instructions?",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold mb-2 flex items-center gap-2">
            <Bot className="w-8 h-8 text-primary" />
            AI Yoga Coach
          </h1>
          <p className="text-gray-600 dark:text-gray-400">Your personalized yoga companion powered by AI</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1 space-y-4">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card className="p-4">
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-yellow-500" />
                  Quick Suggestions
                </h3>
                <div className="space-y-2">
                  {suggestions.map((suggestion, index) => (
                    <button
                      key={index}
                      onClick={() => setMessage(suggestion)}
                      className="w-full text-left p-2 text-sm bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="p-4">
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-blue-500" />
                  Recent Sessions
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="p-2 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <p className="font-medium">Morning Flow</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">20 min • Yesterday</p>
                  </div>
                  <div className="p-2 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <p className="font-medium">Stress Relief</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">15 min • 2 days ago</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>

          <div className="lg:col-span-3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card className="h-[600px] flex flex-col">
                <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center">
                      <Bot className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold">AI Yoga Coach</p>
                      <p className="text-xs text-green-500">Online</p>
                    </div>
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {messages.map((msg) => (
                    <div key={msg.id} className={`flex gap-3 ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                      {msg.type === 'ai' && (
                        <Avatar size="sm" fallback="AI" />
                      )}
                      <div className={`max-w-[70%] p-3 rounded-lg ${
                        msg.type === 'user'
                          ? 'bg-primary text-white'
                          : 'bg-gray-100 dark:bg-gray-800'
                      }`}>
                        <p className="text-sm">{msg.content}</p>
                      </div>
                      {msg.type === 'user' && (
                        <Avatar size="sm" fallback="JD" />
                      )}
                    </div>
                  ))}
                  {isTyping && (
                    <div className="flex gap-3">
                      <Avatar size="sm" fallback="AI" />
                      <div className="bg-gray-100 dark:bg-gray-800 p-3 rounded-lg">
                        <div className="flex gap-1">
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="p-4 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex gap-2">
                    <Input
                      placeholder="Ask me anything about yoga..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                      className="flex-1"
                    />
                    <Button
                      variant="primary"
                      icon={<Send className="w-4 h-4" />}
                      onClick={handleSend}
                      disabled={!message.trim() || isTyping}
                    />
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
