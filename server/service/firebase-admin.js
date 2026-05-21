// const admin = require('firebase-admin');

// const serviceAccount = {
//   projectId: process.env.FIREBASE_PROJECT_ID,
//   privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
//   clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
// };

// if (!admin.apps.length) {
//   admin.initializeApp({
//     credential: admin.credential.cert(serviceAccount),
//   });
//   console.log('Firebase Admin initialized successfully');
// }

// module.exports = admin;

const admin = require('firebase-admin');

const serviceAccount = {
  projectId: process.env.FIREBASE_PROJECT_ID,
  privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
  clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
};

console.log('Firebase Config Check:', {
  projectId: process.env.FIREBASE_PROJECT_ID ? '✓ Set' : '✗ Missing',
  privateKey: process.env.FIREBASE_PRIVATE_KEY ? '✓ Set' : '✗ Missing',
  clientEmail: process.env.FIREBASE_CLIENT_EMAIL ? '✓ Set' : '✗ Missing'
});

if (!admin.apps.length) {
  try {
    console.log('HERE IN THE CREDENDIALS -----------')
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
    });
    console.log('Firebase Admin initialized successfully');
  } catch (error) {
    console.error('Firebase Admin initialization failed:', error.message);
    console.error('Please check your FIREBASE_PRIVATE_KEY format');
  }
} else {
  console.log(' Firebase Admin already initialized');
}

module.exports = admin;