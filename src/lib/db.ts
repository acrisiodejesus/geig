import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { PrismaClient } from "@prisma/client";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID
};


const app = initializeApp(firebaseConfig);
const firestoreDb = getFirestore(app);


const prismaDb = typeof window === "undefined" ? new PrismaClient() : null;

export function getDatabase(type: "firestore" | "prisma") {
  if (type === "firestore") return firestoreDb;
  if (type === "prisma" && prismaDb) return prismaDb;
  throw new Error("Tipo de banco de dados inválido ou indisponível.");
}
