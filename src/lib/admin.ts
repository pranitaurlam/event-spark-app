import { collection, doc, getDocs, updateDoc } from "firebase/firestore";
import { useQuery } from "@tanstack/react-query";
import { db } from "@/lib/firebase";
import type { Role } from "@/lib/auth";
import type { Booking } from "@/lib/bookings";

export type AdminUser = {
  id: string;
  name: string;
  email: string;
  role: Role;
};

async function fetchAllUsers(): Promise<AdminUser[]> {
  const snap = await getDocs(collection(db, "users"));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }) as AdminUser);
}

async function fetchAllBookings(): Promise<Booking[]> {
  const snap = await getDocs(collection(db, "bookings"));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }) as Booking);
}

export function useAllUsers(enabled: boolean) {
  return useQuery({ queryKey: ["adminUsers"], queryFn: fetchAllUsers, enabled });
}

export function useAllBookings(enabled: boolean) {
  return useQuery({ queryKey: ["adminBookings"], queryFn: fetchAllBookings, enabled });
}

export async function setUserRole(uid: string, role: Role) {
  await updateDoc(doc(db, "users", uid), { role });
}

export async function verifyOrganizer(organizerId: string, verified: boolean) {
  await updateDoc(doc(db, "organizers", organizerId), { verified });
}
