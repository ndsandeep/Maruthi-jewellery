import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: "AIzaSyB6-V0aU-kDj5_gEx7q70NbmftK6lYxRmo",
  authDomain: "maruti-jewellers-72607.firebaseapp.com",
  projectId: "maruti-jewellers-72607",
  storageBucket: "maruti-jewellers-72607.firebasestorage.app",
  messagingSenderId: "1028240007357",
  appId: "1:1028240007357:web:06cd7378b2fe9b3befd7d4",
  measurementId: "G-YRSCY5FK1X"
}

const app = initializeApp(firebaseConfig)

export const auth = getAuth(app)
export const db = getFirestore(app)
