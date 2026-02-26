# Yoga Bliss Mobile App - React Native Implementation

## Executive Summary

This document outlines the complete React Native mobile application architecture for Yoga Bliss, designed to extend the web platform's capabilities to mobile devices with native performance and user experience.

## Architecture Overview

### Core Technologies
- **React Native 0.72** with TypeScript
- **React Navigation 6** for native navigation
- **Redux Toolkit** for state management
- **Firebase** for backend services
- **Stripe** for payment processing
- **Native Modules** for device-specific features

### Folder Structure
```
mobile/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── common/         # Shared components
│   │   ├── navigation/      # Navigation components
│   │  └── screens/         # Screen-specific components
│   ├── screens/            # Main application screens
│   ├── navigation/         # Navigation configuration
│   ├── store/              # Redux store and slices
│   ├── services/           # API and business logic
│   ├── hooks/              # Custom React hooks
│   ├── utils/              # Utility functions
│   ├── constants/          # Application constants
│  └── types/              # TypeScript interfaces
├── android/                 # Android native code
├── ios/                    # iOS native code
├── assets/                 # Images, fonts, and static assets
└── __tests__/             # Test files
```

## Key Features Implementation

### 1. Authentication System
```typescript
// Firebase Authentication with Biometric Support
import auth from '@react-native-firebase/auth';
import { appleAuth, appleAuthAndroid } from '@invertase/react-native-apple-authentication';

export class AuthService {
  static async signInWithApple() {
    // iOS Apple Sign In
    const appleAuthRequestResponse = await appleAuth.performRequest({
      requestedOperation: appleAuth.Operation.LOGIN,
      requestedScopes: [appleAuth.Scope.EMAIL, appleAuth.Scope.FULL_NAME],
    });
    
    // Android Apple Sign In
    if (Platform.OS === 'android') {
      const { id_token } = await appleAuthAndroid.configureAndSignInAsync({
        clientId: 'com.yogabliss.client',
        redirectUri: 'https://yogabliss.com/auth/callback',
        scope: appleAuthAndroid.Scope.ALL,
      });
      
      const appleCredential = auth.AppleAuthProvider.credential(id_token);
      return await auth().signInWithCredential(appleCredential);
    }
  }
  
  static async signInWithGoogle() {
    // Google Sign In implementation
    const { idToken } = await GoogleSignin.signIn();
    const googleCredential = auth.GoogleAuthProvider.credential(idToken);
    return await auth().signInWithCredential(googleCredential);
  }
}
```

### 2. Class Booking System
```typescript
// Native Calendar Integration
import { Calendar } from 'react-native-calendars';
import RNCalendarEvents from 'react-native-calendar-events';

export class BookingService {
  static async bookClass(classData: Class, dateTime: Date) {
    // Create booking in Firebase
    const bookingRef = await firestore().collection('bookings').add({
      classId: classData.id,
      userId: auth().currentUser?.uid,
      dateTime: dateTime.toISOString(),
      status: 'confirmed',
      createdAt: firestore.FieldValue.serverTimestamp()
    });
    
    // Add to device calendar
    await RNCalendarEvents.saveEvent(classData.title, {
      startDate: dateTime.toISOString(),
      endDate: new Date(dateTime.getTime() + classData.duration * 60000).toISOString(),
      notes: `Yoga Bliss class with ${classData.instructor}`,
      alarms: [{
        date: new Date(dateTime.getTime() - 30 * 60000) // 30 minutes before
      }]
    });
    
    return bookingRef;
  }
  
  static async getUpcomingClasses() {
    const userId = auth().currentUser?.uid;
    const bookings = await firestore()
      .collection('bookings')
      .where('userId', '==', userId)
      .where('dateTime', '>', new Date().toISOString())
      .orderBy('dateTime', 'asc')
      .get();
      
    return bookings.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  }
}
```

### 3. Payment Integration
```typescript
// Native Payment Processing
import { StripeProvider, initPaymentSheet, presentPaymentSheet } from '@stripe/stripe-react-native';

export class PaymentService {
  static async initializePaymentSheet(amount: number, currency: string = 'usd') {
    const { paymentIntent, ephemeralKey, customer } = await fetchPaymentSheetParams(amount, currency);
    
    const { error } = await initPaymentSheet({
      merchantDisplayName: 'Yoga Bliss',
      paymentIntentClientSecret: paymentIntent,
      customerEphemeralKeySecret: ephemeralKey,
      customerId: customer,
      allowsDelayedPaymentMethods: true,
      defaultBillingDetails: {
        name: 'Jane Doe',
      }
    });
    
    return !error;
  }
  
  static async presentPaymentSheet() {
    const { error } = await presentPaymentSheet();
    return !error;
  }
}
```

### 4. Push Notifications
```typescript
// Native Push Notifications
import notifee, { EventType } from '@notifee/react-native';
import messaging from '@react-native-firebase/messaging';

export class NotificationService {
  static async requestPermission() {
    const authStatus = await messaging().requestPermission();
    const enabled = authStatus === messaging.AuthorizationStatus.AUTHORIZED || 
                   authStatus === messaging.AuthorizationStatus.PROVISIONAL;
    
    if (enabled) {
      console.log('Authorization status:', authStatus);
      await this.setupNotificationChannels();
    }
  }
  
  static async setupNotificationChannels() {
    const channelId = await notifee.createChannel({
      id: 'yoga-bliss',
      name: 'Yoga Bliss Notifications',
      lights: false,
      vibration: true,
    });
    
    return channelId;
  }
  
  static async scheduleClassReminder(classData: Class, dateTime: Date) {
    await notifee.createTriggerNotification({
      id: `class-reminder-${classData.id}`,
      title: 'Class Reminder',
      body: `Your ${classData.title} class starts in 30 minutes`,
      android: {
        channelId: 'yoga-bliss',
        pressAction: {
          id: 'default',
        },
      },
      trigger: {
        timestamp: new Date(dateTime.getTime() - 30 * 60000).getTime(),
      },
    });
  }
}
```

## Native Features Integration

### 1. Camera Integration
```typescript
// Yoga Pose Correction with Camera
import { Camera } from 'react-native-vision-camera';
import { runAsync } from 'react-native-reanimated';

export class PoseDetectionService {
  static async startPoseDetection() {
    const cameraPermission = await Camera.requestCameraPermission();
    if (cameraPermission !== 'authorized') {
      throw new Error('Camera permission not granted');
    }
    
    // Initialize pose detection model
    const poseDetector = await ml().poseDetector();
    
    return {
      cameraPermission,
      poseDetector
    };
  }
  
  static async detectPose(frame: Frame) {
    const poses = await poseDetector.process(frame);
    return poses;
  }
}
```

### 2. Health Integration
```typescript
// Apple Health and Google Fit Integration
import AppleHealthKit from 'react-native-health';
import { GoogleFit } from 'react-native-google-fit';

export class HealthService {
  static async requestHealthPermissions() {
    const permissions = {
      permissions: {
        read: [
          AppleHealthKit.Constants.Permissions.HeartRate,
          AppleHealthKit.Constants.Permissions.StepCount,
          AppleHealthKit.Constants.Permissions.ActiveEnergyBurned,
        ],
        write: [
          AppleHealthKit.Constants.Permissions.HeartRate,
          AppleHealthKit.Constants.Permissions.StepCount,
        ],
      }
    };
    
    return new Promise((resolve, reject) => {
      AppleHealthKit.initHealthKit(permissions, (error) => {
        if (error) {
          reject(error);
        } else {
          resolve(true);
        }
      });
    });
  }
  
  static async getDailySteps() {
    return new Promise((resolve, reject) => {
      AppleHealthKit.getDailyStepCountSamples(options, (error, results) => {
        if (error) {
          reject(error);
        } else {
          resolve(results);
        }
      });
    });
  }
}
```

## Performance Optimizations

### 1. Bundle Optimization
```javascript
// Metro Config for Performance
module.exports = {
  transformer: {
    getTransformOptions: async () => ({
      transform: {
        experimentalImportSupport: false,
        inlineRequires: true,
      },
    }),
  },
  resolver: {
    resolverMainFields: ['sbmodern', 'react-native', 'browser', 'main'],
  },
};
```

### 2. Native Performance
```typescript
// Hermes Engine Configuration
export const hermesConfig = {
  bytecode: {
    enable: true,
    lazy: false,
  },
  gc: {
    enable: true,
    concurrent: true,
  },
};
```

## Deployment Configuration

### 1. iOS Configuration
```xml
<!-- Info.plist -->
<key>NSCameraUsageDescription</key>
<string>Yoga Bliss needs camera access for pose correction</string>
<key>NSHealthShareUsageDescription</key>
<string>Yoga Bliss needs health data to track your progress</string>
<key>NSHealthUpdateUsageDescription</key>
<string>Yoga Bliss needs to update your health data</string>
```

### 2. Android Configuration
```xml
<!-- AndroidManifest.xml -->
<uses-permission android:name="android.permission.CAMERA" />
<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
<uses-permission android:name="android.permission.BLUETOOTH" />
<uses-permission android:name="android.permission.BLUETOOTH_ADMIN" />
```

## Testing Strategy

### 1. Unit Testing
```typescript
// Jest Configuration
export const jestConfig = {
  preset: 'react-native',
  setupFilesAfterEnv: ['@testing-library/jest-native/extend-expect'],
  transformIgnorePatterns: [
    'node_modules/(?!(@react-native|react-clone-referenced-element|@react-native-community|@react-navigation))',
  ],
};
```

### 2. E2E Testing
```typescript
// Detox Configuration
export const detoxConfig = {
  testRunner: 'jest',
  specs: 'e2e',
  behavior: {
    init: {
      exposeGlobals: true,
    },
  },
  apps: {
    'ios.debug': {
      type: 'ios.app',
      binaryPath: 'ios/build/Build/Products/Debug-iphonesimulator/YogaBlissMobile.app',
      build: 'xcodebuild -workspace ios/YogaBlissMobile.xcworkspace -scheme YogaBlissMobile -configuration Debug -sdk iphonesimulator -derivedDataPath ios/build',
    },
  },
};
```

## Monitoring and Analytics

### 1. Crash Reporting
```typescript
// Sentry Integration
import * as Sentry from '@sentry/react-native';

Sentry.init({
  dsn: 'YOUR_SENTRY_DSN',
  enableInExpoDevelopment: true,
  debug: __DEV__,
});
```

### 2. Performance Monitoring
```typescript
// Firebase Performance Monitoring
import perf from '@react-native-firebase/perf';

export class PerformanceService {
  static async startTrace(traceName: string) {
    const trace = await perf().startTrace(traceName);
    return trace;
  }
  
  static async recordCustomMetric(metricName: string, value: number) {
    await perf().setPerformanceCollectionEnabled(true);
    await perf().setMetric(metricName, value);
  }
}
```

## Security Considerations

### 1. Data Encryption
```typescript
// Secure Storage Implementation
import RNSecureKeyStore from 'react-native-secure-key-store';

export class SecureStorageService {
  static async storeSecure(key: string, value: string) {
    await RNSecureKeyStore.set(key, value, {
      accessible: RNSecureKeyStore.ACCESSIBLE.WHEN_UNLOCKED,
    });
  }
  
  static async getSecure(key: string) {
    return await RNSecureKeyStore.get(key);
  }
}
```

### 2. Network Security
```typescript
// SSL Pinning Configuration
export const sslPinningConfig = {
  certs: ['yogabliss.crt'],
  timeout: 60000,
  port: 443,
  publicKeyHash: 'sha256/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=',
};
```

## Future Enhancements

### 1. AR/VR Integration
```typescript
// AR Yoga Classes
import { ARKit } from 'react-native-arkit';

export class ARService {
  static async startARSession() {
    const arSession = await ARKit.startARSession({
      trackingType: 'world',
      planeDetection: true,
    });
    
    return arSession;
  }
}
```

### 2. Wearable Integration
```typescript
// Apple Watch and Wear OS
import { AppleWatch } from 'react-native-apple-watch';

export class WearableService {
  static async connectToWatch() {
    const isPaired = await AppleWatch.isPaired();
    if (isPaired) {
      await AppleWatch.sendMessage({
        type: 'HEART_RATE_MONITORING',
        enabled: true,
      });
    }
  }
}
```

This mobile implementation extends the Yoga Bliss platform to mobile devices with native performance, device integration, and enhanced user experience while maintaining consistency with the web platform's architecture and design.