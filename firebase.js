// -----------------------------------------------------
//  FIREBASE INITIALIZATION
// -----------------------------------------------------
import { 
    initializeApp 
  } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
  
  import { 
    getAuth, 
    createUserWithEmailAndPassword, 
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged
  } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";
  
  import {
    getFirestore,
    doc,
    setDoc,
    getDoc
  } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";
  
  
  // -----------------------------------------------------
  // Your Firebase Config
  // -----------------------------------------------------
  const firebaseConfig = {
    apiKey: "AIzaSyC3HpwrRiTwvPNFU4mY0H44nR9O53C2W01U",
    authDomain: "questbasedsystem-7dff7.firebaseapp.com",
    projectId: "questbasedsystem-7dff7",
    storageBucket: "questbasedsystem-7dff7.appspot.com",
    messagingSenderId: "553591558576",
    appId: "1:553591558576:web:8817018fd73a886f234675",
    measurementId: "G-RKE422HWT"
  };
  
  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);
  const db = getFirestore(app);
  
  
  // -----------------------------------------------------
  //  SIGN UP
  // -----------------------------------------------------
  async function registerUser(email, password, username) {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
  
      // Save username to Firestore
      await setDoc(doc(db, "users", user.uid), {
        username: username,
        email: email
      });
  
      alert("Account created successfully!");
      return true;
  
    } catch (err) {
      console.error(err);
      alert(err.message);
      return false;
    }
  }
  
  
  // -----------------------------------------------------
  //  LOGIN
  // -----------------------------------------------------
  async function loginUser(email, password) {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      alert("Logged in successfully!");
      return true;
    } catch (err) {
      console.error(err);
      alert(err.message);
      return false;
    }
  }
  
  
  // -----------------------------------------------------
  //  LOGOUT
  // -----------------------------------------------------
  async function logoutUser() {
    await signOut(auth);
    alert("Logged out.");
  }
  
  
  // -----------------------------------------------------
  //  REAL-TIME USER LISTENER
  // -----------------------------------------------------
  onAuthStateChanged(auth, async (user) => {
    if (user) {
      console.log("User logged in:", user.uid);
  
      // Load custom username from Firestore
      const docSnap = await getDoc(doc(db, "users", user.uid));
  
      if (docSnap.exists()) {
        const username = docSnap.data().username;
        localStorage.setItem("loggedInUser", username);
        console.log("Loaded username:", username);
      }
  
    } else {
      console.log("No user logged in");
      localStorage.removeItem("loggedInUser");
    }
  });
  
  
  // -----------------------------------------------------
  //  EXPORT FUNCTIONS
  // -----------------------------------------------------
  window.registerUser = registerUser;
  window.loginUser = loginUser;
  window.logoutUser = logoutUser;
  