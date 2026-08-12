import { doc, getDoc, setDoc, updateDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import type { Event, Organizer } from "@/data/events";

export async function claimAdminWithPasscode(uid: string, passcode: string) {
  await setDoc(doc(db, "adminPasscodeAttempts", uid), { passcode });
  // The users/{uid} update rule checks the passcode doc above via get();
  // this throws permission-denied if it doesn't match.
  await updateDoc(doc(db, "users", uid), { role: "admin" });
}

export async function becomePublisher(uid: string, name: string) {
  const userRef = doc(db, "users", uid);
  const organizerRef = doc(db, "organizers", uid);

  // Role must flip to 'publisher' first: the organizer-profile create rule
  // requires the caller to already hold the publisher role.
  await updateDoc(userRef, { role: "publisher" });

  const existingOrganizer = await getDoc(organizerRef);
  if (!existingOrganizer.exists()) {
    await setDoc(organizerRef, {
      name,
      avatar: "",
      events: 0,
      followers: "0",
      verified: false,
      bio: "",
    });
  }
}

export async function saveOrganizerProfile(
  uid: string,
  data: Pick<Organizer, "name" | "avatar" | "bio">,
) {
  await updateDoc(doc(db, "organizers", uid), data);
}

export type NewEventInput = Omit<Event, "organizerId"> & { id: string };

export async function createEvent(organizerId: string, input: NewEventInput) {
  const { id, ...rest } = input;
  await setDoc(doc(db, "events", id), {
    ...rest,
    organizerId,
    order: Date.now(),
  });
}

export async function updateEvent(eventId: string, data: Partial<Omit<Event, "id" | "organizerId">>) {
  await updateDoc(doc(db, "events", eventId), data);
}
