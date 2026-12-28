import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, onAuthStateChanged, signOut, updateProfile, sendPasswordResetEmail } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";
import { getFirestore, doc, setDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

// PASTE YOUR FIREBASE CONFIG HERE (Firebase console > Project settings)
const firebaseConfig = {
  apiKey: "AIzaSyB-txY7FJTD4dXjI5cLsh4vfwVSh8Ri1-c",
  authDomain: "techphantoms-d2324.firebaseapp.com",
  projectId: "techphantoms-d2324",
  appId: "1:279442863007:web:b756e8effd77b8ee7403aa"
};

const $ = (id) => document.getElementById(id);
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
let signingUp = false;
let busy = false;

$("switchBtn").addEventListener("click", () => {
  signingUp = !signingUp;
  $("title").textContent = $("submitBtn").textContent = signingUp ? "Sign up" : "Sign in";
  $("switchBtn").textContent = signingUp ? "I already have an account" : "Create a new account";
  $("nameRow").hidden = !signingUp;
  $("msg").textContent = "";
});

// Saves one record per user in the "users" collection
async function saveUser(user, extra = {}) {
  await setDoc(doc(db, "users", user.uid), { email: user.email, lastLogin: serverTimestamp(), ...extra }, { merge: true });
}

$("authForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  if (busy) return;
  busy = true;
  $("msg").textContent = "Please wait…";
  const email = $("email").value, password = $("password").value, name = $("name").value.trim();
  try {
    if (signingUp) {
      const { user } = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(user, { displayName: name });
      await saveUser(user, { name, createdAt: serverTimestamp() });
      $("welcome").textContent = "Welcome, " + (name || user.email);
    } else {
      const { user } = await signInWithEmailAndPassword(auth, email, password);
      await saveUser(user);
    }
    location.href = "index.html"; // go to the home page
  } catch (error) {
    $("msg").textContent = "That did not work (" + (error.code || "unknown error") + ").";
  }
  busy = false;
});

onAuthStateChanged(auth, (user) => {
  $("authForm").hidden = !!user;
  $("profile").hidden = !user;
  if (user) {
    $("welcome").textContent = "Welcome, " + (user.displayName || user.email);
    $("userEmail").textContent = user.email;
  }
});

$("logoutBtn").addEventListener("click", () => signOut(auth));

$("resetBtn").addEventListener("click", async (e) => {
  e.preventDefault();
  const email = $("email").value.trim();
  if (!email) { $("msg").textContent = "Type your email above first."; return; }
  try {
    await sendPasswordResetEmail(auth, email);
    $("msg").textContent = "If an account exists for this email, a reset link has been sent. Check spam too.";
  } catch (error) {
    $("msg").textContent = "Could not send (" + (error.code || "unknown error") + ").";
  }
});
