import firebase from 'firebase/compat/app'
import 'firebase/compat/auth'
import 'firebase/compat/firestore'
import { getFirestore, initializeFirestore } from 'firebase/firestore'
const firebaseConfig = {
  apiKey: 'AIzaSyDdJTBclj3BvKF0dPPgDNz8_k5CkxQquPY',
  authDomain: 'oyama-paracel.firebaseapp.com',
  // databaseURL:
  //   'https://yamazaki-paracel-test-default-rtdb.asia-southeast1.firebasedatabase.app',
  projectId: 'oyama-paracel',
  storageBucket: 'oyama-paracel.appspot.com',
  messagingSenderId: '543113964593',
  appId: '1:543113964593:web:88187abff6a4b7baedb910',
  //   measurementId: 'G-V9YEJW5H1M',
}
const firebaseApp = firebase.initializeApp(firebaseConfig)
// const firebaseAuth = firebase.auth()
const database = initializeFirestore(firebaseApp, {
  experimentalForceLongPolling: true,
})
// const credentials = firebase.auth.EmailAuthProvider
// const database = getFirestore(firebaseApp)

export { database }
