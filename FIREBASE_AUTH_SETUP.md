# Firebase Authentication Setup Guide

## Environment Configuration

Create a `.env.local` file in your project root with the following Firebase configuration:

```env
# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=your-api-key-here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789012
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789012:web:abcdef1234567890
```

## Firebase Project Setup

### 1. Create Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project"
3. Enter project name: "Yoga Bliss"
4. Enable Google Analytics (optional)
5. Create project

### 2. Enable Authentication
1. In Firebase Console, navigate to "Authentication"
2. Click "Get Started"
3. Enable the following sign-in methods:
   - **Email/Password** - For traditional email registration
   - **Google** - For Google Sign-In
   - **Anonymous** - For guest access (optional)

### 3. Configure Google Sign-In
1. In Authentication → Sign-in method → Google
2. Enable Google sign-in
3. Add your support email
4. Save configuration

### 4. Add Web App to Firebase
1. Click the gear icon → "Project settings"
2. Under "Your apps", click the web icon (</>)
3. Register app with name "Yoga Bliss Web"
4. Copy the Firebase configuration object
5. Add to your `.env.local` file

## Security Rules Configuration

### Firestore Security Rules
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can read their own profile
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Classes are publicly readable
    match /classes/{classId} {
      allow read: if true;
      allow write: if request.auth != null && request.auth.token.admin == true;
    }
    
    // Bookings are only accessible to the user
    match /bookings/{bookingId} {
      allow read, write: if request.auth != null && 
        (resource.data.userId == request.auth.uid || 
         request.auth.token.admin == true);
    }
    
    // Reviews are publicly readable, writable by authenticated users
    match /reviews/{reviewId} {
      allow read: if true;
      allow write: if request.auth != null && 
        (resource.data.userId == request.auth.uid || 
         request.auth.token.admin == true);
    }
    
    // Instructors can manage their own profiles
    match /instructors/{instructorId} {
      allow read: if true;
      allow write: if request.auth != null && 
        (resource.data.userId == request.auth.uid || 
         request.auth.token.admin == true);
    }
  }
}
```

### Storage Security Rules
```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    // User profile images
    match /users/{userId}/{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Class images
    match /classes/{classId}/{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null && request.auth.token.admin == true;
    }
  }
}
```

## Authentication Flow Implementation

### 1. User Registration Flow
```javascript
// Email/Password Registration
const result = await AuthService.signUpWithEmail(
  'user@example.com',
  'password123',
  'John Doe'
);

if (result.success) {
  // User is automatically signed in
  console.log('User registered:', result.user);
} else {
  // Handle registration error
  console.error('Registration failed:', result.error);
}
```

### 2. User Sign-In Flow
```javascript
// Email/Password Sign In
const result = await AuthService.signInWithEmail(
  'user@example.com',
  'password123'
);

if (result.success) {
  // User is signed in
  console.log('User signed in:', result.user);
} else {
  // Handle sign-in error
  console.error('Sign in failed:', result.error);
}

// Google Sign In
const googleResult = await AuthService.signInWithGoogle();
if (googleResult.success) {
  console.log('Google sign in successful:', googleResult.user);
}
```

### 3. Password Reset Flow
```javascript
// Send password reset email
const result = await AuthService.resetPassword('user@example.com');

if (result.success) {
  console.log('Reset email sent');
} else {
  console.error('Reset failed:', result.error);
}
```

## User Data Management

### 1. User Profile Structure
```javascript
// User document in Firestore
{
  uid: "user-uid",
  email: "user@example.com",
  displayName: "John Doe",
  photoURL: "https://example.com/photo.jpg",
  createdAt: Timestamp,
  lastLoginAt: Timestamp,
  emailVerified: true,
  role: "user", // "user", "instructor", "admin"
  preferences: {
    notification: true,
    newsletter: false,
    darkMode: false
  },
  profile: {
    bio: "Yoga practitioner since 2020",
    experienceLevel: "Intermediate",
    goals: ["flexibility", "stress-relief"],
    favoriteCategories: ["Vinyasa", "Yin"]
  }
}
```

### 2. User Data Synchronization
```javascript
// Create/update user document in Firestore
const createUserDocument = async (user) => {
  const userRef = doc(db, 'users', user.uid);
  const userData = {
    uid: user.uid,
    email: user.email,
    displayName: user.displayName,
    photoURL: user.photoURL,
    createdAt: serverTimestamp(),
    lastLoginAt: serverTimestamp(),
    emailVerified: user.emailVerified,
    role: 'user'
  };
  
  await setDoc(userRef, userData, { merge: true });
};
```

## Error Handling

### Common Authentication Errors
```javascript
const handleAuthError = (error) => {
  switch (error.code) {
    case 'auth/email-already-in-use':
      return 'This email is already registered';
    case 'auth/invalid-email':
      return 'Please enter a valid email address';
    case 'auth/weak-password':
      return 'Password must be at least 6 characters';
    case 'auth/user-disabled':
      return 'This account has been disabled';
    case 'auth/user-not-found':
      return 'No account found with this email';
    case 'auth/wrong-password':
      return 'Incorrect password';
    case 'auth/too-many-requests':
      return 'Too many failed attempts. Please try again later';
    default:
      return 'Authentication failed. Please try again';
  }
};
```

## Testing Authentication

### 1. Test User Creation
```javascript
// Create test users for development
const createTestUser = async () => {
  const testUsers = [
    {
      email: 'test@example.com',
      password: 'password123',
      displayName: 'Test User'
    }
  ];

  for (const user of testUsers) {
    await AuthService.signUpWithEmail(
      user.email,
      user.password,
      user.displayName
    );
  }
};
```

### 2. Authentication Testing
```javascript
// Test authentication flows
const testAuthFlows = async () => {
  // Test registration
  const registerResult = await AuthService.signUpWithEmail(
    'newuser@example.com',
    'password123',
    'New User'
  );
  
  // Test sign out
  await AuthService.signOutUser();
  
  // Test sign in
  const signInResult = await AuthService.signInWithEmail(
    'newuser@example.com',
    'password123'
  );
  
  // Test password reset
  await AuthService.resetPassword('newuser@example.com');
};
```

## Production Deployment

### 1. Environment Variables
- Set environment variables in your hosting platform
- Use different Firebase projects for development/staging/production
- Enable domain restrictions for authentication

### 2. Security Considerations
- Enable email verification for new users
- Implement rate limiting for authentication requests
- Use HTTPS in production
- Regular security audits of Firebase rules

### 3. Monitoring
- Set up Firebase Authentication monitoring
- Track authentication events and anomalies
- Monitor for suspicious login attempts
- Implement proper logging for audit trails

This setup provides a production-ready authentication system with proper security, error handling, and user management capabilities.