'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Badge } from '../../components/ui/Badge';
import { Avatar } from '../../components/ui/Avatar';
import { Modal } from '../../components/ui/Modal';
import { Calendar, Clock, Users, CreditCard, Check, AlertCircle } from 'lucide-react';
import { useAppStore } from '../../lib/store';
import { formatPrice, formatDate } from '../../lib/utils';

const BookingPage: React.FC = () => {
  const [selectedClass, setSelectedClass] = React.useState<Class | null>(null);
  const [selectedDate, setSelectedDate] = React.useState('');
  const [selectedTime, setSelectedTime] = React.useState('');
  const [showPaymentModal, setShowPaymentModal] = React.useState(false);
  const [bookingStep, setBookingStep] = React.useState(1);
  const { user, isLoading } = useAppStore();

  interface Class {
    id: string;
    title: string;
    instructor: string;
    level: string;
    duration: string;
    price: number;
    rating: number;
    spots: number;
    maxStudents: number;
    image: string;
    description: string;
  }

  const classes = [
    {
      id: '1',
      title: 'Morning Vinyasa Flow',
      instructor: 'Sarah Johnson',
      level: 'Intermediate',
      duration: '60 min',
      price: 25,
      rating: 4.8,
      spots: 8,
      maxStudents: 20,
      image: '/api/placeholder/400/300',
      description: 'Energizing morning flow to start your day with strength and flexibility'
    },
    {
      id: '2',
      title: 'Gentle Hatha',
      instructor: 'Michael Chen',
      level: 'Beginner',
      duration: '45 min',
      price: 20,
      rating: 4.9,
      spots: 12,
      maxStudents: 15,
      image: '/api/placeholder/400/300',
      description: 'Perfect for beginners, focusing on basic poses and breathing'
    }
  ];

  const timeSlots = [
    '7:00 AM', '8:30 AM', '10:00 AM', '12:00 PM',
    '2:00 PM', '4:00 PM', '6:00 PM', '7:30 PM'
  ];

  const availableDates = Array.from({ length: 14 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() + i);
    return date.toISOString().split('T')[0];
  });

  const handleClassSelect = (classItem: Class) => {
    setSelectedClass(classItem);
    setBookingStep(2);
  };

  const handleDateTimeSelect = () => {
    if (selectedDate && selectedTime) {
      setBookingStep(3);
    }
  };

  const [paymentError, setPaymentError] = React.useState<string | null>(null);

  const handlePayment = async () => {
    let error = null;
    
    if (!user) {
      error = 'User not logged in';
    }
    
    if (selectedClass?.price !== 25 && selectedClass?.price !== 20) {
      error = 'Invalid pricing';
    }
    
    setPaymentError(error);
    
    if (error) return;
    
    setShowPaymentModal(false);
    setBookingStep(1);
    setSelectedClass(null);
    setSelectedDate('');
    setSelectedTime('');
  };

  const handleBookingComplete = async () => {
    if (!selectedClass || !selectedDate || !selectedTime) {
      return;
    }

    setShowPaymentModal(true);
  };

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
            Book Your Class
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Choose your perfect yoga session and schedule your practice
          </p>
        </motion.div>

        {/* Progress Steps */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <div className="flex items-center justify-center space-x-4">
            {[1, 2, 3].map((step) => (
              <React.Fragment key={step}>
                <div className={`
                  w-10 h-10 rounded-full flex items-center justify-center
                  ${bookingStep >= step ? 'bg-purple-600 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400'}
                `}>
                  {step}
                </div>
                {step < 3 && (
                  <div className={`w-16 h-1 ${bookingStep > step ? 'bg-purple-600' : 'bg-gray-200 dark:bg-gray-700'}`} />
                )}
              </React.Fragment>
            ))}
          </div>
          <div className="flex justify-center mt-2 space-x-16 text-sm">
            <span className={bookingStep >= 1 ? 'text-purple-600 dark:text-purple-400' : 'text-gray-500'}>
              Select Class
            </span>
            <span className={bookingStep >= 2 ? 'text-purple-600 dark:text-purple-400' : 'text-gray-500'}>
              Choose Time
            </span>
            <span className={bookingStep >= 3 ? 'text-purple-600 dark:text-purple-400' : 'text-gray-500'}>
              Payment
            </span>
          </div>
        </motion.div>

        {/* Step 1: Select Class */}
        {bookingStep === 1 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="text-2xl font-semibold mb-6 text-gray-900 dark:text-gray-100">
              Choose a Class
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {classes.map((classItem) => (
                <Card
                  key={classItem.id}
                  variant="elevated"
                  className="cursor-pointer hover:shadow-lg transition-shadow"
                  onClick={() => handleClassSelect(classItem)}
                >
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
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
                      </div>
                      <Badge variant="default" size="sm">
                        {classItem.level}
                      </Badge>
                    </div>

                    <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">
                      {classItem.description}
                    </p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {classItem.duration}
                        </span>
                        <span className="flex items-center gap-1">
                          <Users className="w-4 h-4" />
                          {classItem.spots} spots
                        </span>
                      </div>
                      <span className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                        ${classItem.price}
                      </span>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </motion.div>
        )}

        {/* Step 2: Select Date and Time */}
        {bookingStep === 2 && selectedClass && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="text-2xl font-semibold mb-6 text-gray-900 dark:text-gray-100">
              Choose Date and Time
            </h2>

            {/* Selected Class Summary */}
            <Card variant="elevated" className="mb-6">
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-gray-100">
                  {selectedClass.title}
                </h3>
                <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                  <span>{selectedClass.instructor}</span>
                  <span>•</span>
                  <span>{selectedClass.duration}</span>
                  <span>•</span>
                  <span>${selectedClass.price}</span>
                </div>
              </div>
            </Card>

            {/* Date Selection */}
            <div className="mb-6">
              <h3 className="text-lg font-medium mb-4 text-gray-900 dark:text-gray-100">
                Select Date
              </h3>
              <div className="grid grid-cols-7 gap-2">
                {availableDates.map((date) => (
                  <Button
                    key={date}
                    variant={selectedDate === date ? 'primary' : 'outline'}
                    size="sm"
                    onClick={() => setSelectedDate(date)}
                    className="text-xs"
                  >
                    {new Date(date).toLocaleDateString('en-US', { 
                      month: 'short', 
                      day: 'numeric' 
                    })}
                  </Button>
                ))}
              </div>
            </div>

            {/* Time Selection */}
            <div className="mb-6">
              <h3 className="text-lg font-medium mb-4 text-gray-900 dark:text-gray-100">
                Select Time
              </h3>
              <div className="grid grid-cols-4 gap-2">
                {timeSlots.map((time) => (
                  <Button
                    key={time}
                    variant={selectedTime === time ? 'primary' : 'outline'}
                    size="sm"
                    onClick={() => setSelectedTime(time)}
                  >
                    {time}
                  </Button>
                ))}
              </div>
            </div>

            <div className="flex justify-between">
              <Button
                variant="outline"
                onClick={() => setBookingStep(1)}
              >
                Back
              </Button>
              <Button
                variant="primary"
                onClick={handleDateTimeSelect}
                disabled={!selectedDate || !selectedTime}
              >
                Continue to Payment
              </Button>
            </div>
          </motion.div>
        )}

        {/* Step 3: Payment */}
        {bookingStep === 3 && selectedClass && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="text-2xl font-semibold mb-6 text-gray-900 dark:text-gray-100">
              Payment Details
            </h2>

            {/* Booking Summary */}
            <Card variant="elevated" className="mb-6">
              <div className="p-6">
                <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-gray-100">
                  Booking Summary
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Class:</span>
                    <span className="font-medium text-gray-900 dark:text-gray-100">
                      {selectedClass.title}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Instructor:</span>
                    <span className="font-medium text-gray-900 dark:text-gray-100">
                      {selectedClass.instructor}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Date:</span>
                    <span className="font-medium text-gray-900 dark:text-gray-100">
                      {formatDate(selectedDate)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Time:</span>
                    <span className="font-medium text-gray-900 dark:text-gray-100">
                      {selectedTime}
                    </span>
                  </div>
                  <div className="border-t pt-3">
                    <div className="flex justify-between text-lg font-semibold">
                      <span>Total:</span>
                      <span className="text-purple-600 dark:text-purple-400">
                        ${selectedClass.price}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Payment Form */}
            <Card variant="elevated" className="mb-6">
              <div className="p-6">
                <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-gray-100">
                  Payment Information
                </h3>
                <div className="space-y-4">
                  <Input
                    placeholder="Card Number"
                    icon={<CreditCard className="w-5 h-5" />}
                    error={paymentError}
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <Input placeholder="MM/YY" />
                    <Input placeholder="CVV" />
                  </div>
                  <Input placeholder="Cardholder Name" />
                </div>
              </div>
            </Card>

            <div className="flex justify-between">
              <Button
                variant="outline"
                onClick={() => setBookingStep(2)}
              >
                Back
              </Button>
              <Button
                variant="primary"
                onClick={handleBookingComplete}
                disabled={isLoading}
              >
                Complete Booking
              </Button>
            </div>
          </motion.div>
        )}

        {/* Payment Success Modal */}
        <Modal
          isOpen={showPaymentModal}
          onClose={() => setShowPaymentModal(false)}
          title="Payment Successful"
          size="md"
        >
          <div className="text-center py-6">
            <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="w-8 h-8 text-green-600 dark:text-green-400" />
            </div>
            <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-gray-100">
              Booking Confirmed!
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Your yoga class has been successfully booked. Check your email for confirmation details.
            </p>
            <Button
              variant="primary"
              onClick={handlePayment}
              className="w-full"
            >
              Done
            </Button>
          </div>
        </Modal>
      </div>
    </div>
  );
};

export default BookingPage;