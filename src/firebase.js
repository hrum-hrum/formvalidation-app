// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: 'AIzaSyB2eoLd0n79-7Fup8ztbE0uNtBWnVWsPsI',
  authDomain: 'earworm-db.firebaseapp.com',
  projectId: 'earworm-db',
  storageBucket: 'earworm-db.firebasestorage.app',
  messagingSenderId: '1090067701430',
  appId: '1:1090067701430:web:370501b2665612f3ba5017',
}

// Initialize Firebase
const app = initializeApp(firebaseConfig)
const db = getFirestore(app)

export { db }
