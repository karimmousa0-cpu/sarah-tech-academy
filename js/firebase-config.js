import { initializeApp, getApps } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signOut
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {
  getFirestore,
  collection,
  addDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// سيتم استبدال القيم التالية بمفاتيح مشروعك في الخطوة القادمة
export const firebaseConfig = {
  apiKey: "AIzaSyCi3nB41j75p9WP7eLzhHg95AozcpWoNrc",
  authDomain: "sarah-tech-academy.firebaseapp.com",
  projectId: "sarah-tech-academy",
  storageBucket: "sarah-tech-academy.firebasestorage.app",
  messagingSenderId: "452747555305",
  appId: "1:452747555305:web:77a0e5919e21b9fe535b78"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

export const INTERNAL_EMAIL_DOMAIN = "sarah-academy.local";

export function usernameToEmail(input) {
  const clean = input.trim().toLowerCase();
  if (clean.includes("@")) return clean;
  return clean.replace(/\s+/g, ".") + "@" + INTERNAL_EMAIL_DOMAIN;
}

export async function createEmployeeAuthAccount(username, password) {
  const existing = getApps().find(a => a.name === "Secondary");
  const secondaryApp = existing || initializeApp(firebaseConfig, "Secondary");
  const secondaryAuth = getAuth(secondaryApp);
  const email = usernameToEmail(username);
  const cred = await createUserWithEmailAndPassword(secondaryAuth, email, password);
  const uid = cred.user.uid;
  await signOut(secondaryAuth);
  return { uid, email };
}

export async function writeAuditLog({ uid, username, role, action, details = "" }) {
  try {
    await addDoc(collection(db, "audit_logs"), {
      uid: uid || "anonymous",
      username: username || "unknown",
      role: role || "unknown",
      action,
      details,
      userAgent: navigator.userAgent.slice(0, 120),
      createdAt: serverTimestamp(),
      clientTime: new Date().toISOString()
    });
  } catch (err) {
    console.warn("Audit log skipped:", err.message);
  }
}