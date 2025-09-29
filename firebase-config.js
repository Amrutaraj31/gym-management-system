<script type="module">
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-app.js";
  import { getAuth } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-auth.js";
  import { getFirestore } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-firestore.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-analytics.js";


const firebaseConfig = {
  apiKey: "AIzaSyDFmNXtvDa3OGMVVHYj30PDIxBWgQWs6IQ",
  authDomain: "gym-management-system-7d1d9.firebaseapp.com",
  projectId: "gym-management-system-7d1d9",
  storageBucket: "gym-management-system-7d1d9.appspot.com",
  messagingSenderId: "843100718045",
  appId: "1:843100718045:web:32232c78cc9dfbb07cec34",
  measurementId: "G-CVBBX1DHZY"
};


  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);  
  const db = getFirestore(app); 
  const analytics = getAnalytics(app);

  // Make auth/db available globally if needed
  window.auth = auth;
  window.db = db;
</script>

