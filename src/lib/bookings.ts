import {
  addDoc,
  collection,
  doc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from "firebase/firestore";
import { useQuery } from "@tanstack/react-query";
import { db } from "@/lib/firebase";
import type { Event, TicketType } from "@/data/events";

export type PaymentStatus = "paid" | "refunded";
export type CheckinStatus = "pending" | "checked-in" | "cancelled";

export type Booking = {
  id: string;
  userId: string;
  eventId: string;
  eventName: string;
  ticketTypeId: string;
  ticketTypeName: string;
  quantity: number;
  unitPrice: number;
  amount: number;
  paymentStatus: PaymentStatus;
  checkinStatus: CheckinStatus;
};

export async function createBooking(
  userId: string,
  event: Event,
  ticket: TicketType,
  quantity: number,
) {
  await addDoc(collection(db, "bookings"), {
    userId,
    eventId: event.id,
    eventName: event.name,
    ticketTypeId: ticket.id,
    ticketTypeName: ticket.name,
    quantity,
    unitPrice: ticket.price,
    amount: ticket.price * quantity,
    paymentStatus: "paid",
    checkinStatus: "pending",
    createdAt: serverTimestamp(),
  });
}

export async function cancelBooking(bookingId: string) {
  await updateDoc(doc(db, "bookings", bookingId), {
    checkinStatus: "cancelled",
    paymentStatus: "refunded",
  });
}

export async function checkInBooking(bookingId: string) {
  await updateDoc(doc(db, "bookings", bookingId), {
    checkinStatus: "checked-in",
  });
}

async function fetchMyBookings(userId: string): Promise<Booking[]> {
  const snap = await getDocs(
    query(collection(db, "bookings"), where("userId", "==", userId), orderBy("createdAt", "desc")),
  );
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }) as Booking);
}

async function fetchEventBookings(eventId: string): Promise<Booking[]> {
  const snap = await getDocs(
    query(collection(db, "bookings"), where("eventId", "==", eventId), orderBy("createdAt", "desc")),
  );
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }) as Booking);
}

export function useMyBookings(userId: string | undefined) {
  return useQuery({
    queryKey: ["myBookings", userId],
    queryFn: () => fetchMyBookings(userId as string),
    enabled: !!userId,
  });
}

export function useEventBookings(eventId: string | undefined) {
  return useQuery({
    queryKey: ["eventBookings", eventId],
    queryFn: () => fetchEventBookings(eventId as string),
    enabled: !!eventId,
  });
}
