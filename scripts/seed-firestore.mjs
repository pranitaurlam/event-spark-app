import { initializeApp } from "firebase/app";
import { getAuth, signInAnonymously } from "firebase/auth";
import { getFirestore, doc, writeBatch } from "firebase/firestore";
import { config } from "dotenv";
import { categories, organizers, events } from "../src/data/events.ts";

config({ path: ".env.local" });

const firebaseConfig = {
  apiKey: process.env.VITE_FIREBASE_API_KEY,
  authDomain: process.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: process.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.VITE_FIREBASE_APP_ID,
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app, "event-spark-db");

await signInAnonymously(auth);

const batch = writeBatch(db);
for (const category of categories) {
  batch.set(doc(db, "categories", category.id), category);
}
for (const organizer of organizers) {
  batch.set(doc(db, "organizers", organizer.id), organizer);
}
events.forEach((event, index) => {
  batch.set(doc(db, "events", event.id), { ...event, order: index });
});
await batch.commit();

console.log(
  `Seeded ${categories.length} categories, ${organizers.length} organizers, ${events.length} events.`,
);
process.exit(0);
