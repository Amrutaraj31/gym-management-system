
import { auth } from "./firebase-config.js";
import { signInWithEmailAndPassword, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/9.22.1/firebase-auth.js";
import { getAuth, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-auth.js";
import { app } from "./firebase-config.js";


const loginForm = document.getElementById("loginForm");
const logoutBtn = document.getElementById("logoutBtn") || document.getElementById("logout") || document.getElementById("logoutMember");
const message = document.getElementById("message");

if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      message.textContent = "Login successful. Redirecting...";
      setTimeout(() => {
        if (email.includes("admin")){ location.href = "admin.html"}
        else{location.href = "member.html"};
      }, 600);
    } catch (err) {
      message.textContent = "Login failed: " + err.message;
    }
  });
}

if (logoutBtn) {
  logoutBtn.addEventListener("click", async () => {
    await signOut(auth);
    windows.location.href = "login.html";
  });
}

onAuthStateChanged(auth, (user) => {
  const path = location.pathname.split("/").pop();
  if (!user && (path === "admin.html" || path === "member.html")) {
    location.href = "login.html";
  }
});

const auth = getAuth(app);

export function requireAuth(role) {
  onAuthStateChanged(auth, (user) => {
    if (!user) {
      window.location.href = "login.html"; // redirect if not logged in
    }
  });
}

export async function logoutUser() {
  await signOut(auth);
  window.location.href = "login.html";
}
