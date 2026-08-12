import { collection, doc, getDoc, getDocs, orderBy, query, where } from "firebase/firestore";
import { useQuery } from "@tanstack/react-query";
import { db } from "@/lib/firebase";
import type { Category, Event, Organizer } from "@/data/events";

async function fetchCategories(): Promise<Category[]> {
  const snap = await getDocs(collection(db, "categories"));
  return snap.docs.map((d) => ({ ...(d.data() as Category), id: d.id }));
}

async function fetchOrganizers(): Promise<Organizer[]> {
  const snap = await getDocs(collection(db, "organizers"));
  return snap.docs.map((d) => ({ ...(d.data() as Organizer), id: d.id }));
}

async function fetchEvents(): Promise<Event[]> {
  const snap = await getDocs(query(collection(db, "events"), orderBy("order")));
  return snap.docs.map((d) => ({ ...(d.data() as Event), id: d.id }));
}

async function fetchEvent(eventId: string): Promise<Event | null> {
  const snap = await getDoc(doc(db, "events", eventId));
  return snap.exists() ? { ...(snap.data() as Event), id: snap.id } : null;
}

async function fetchPublisherEvents(organizerId: string): Promise<Event[]> {
  const snap = await getDocs(query(collection(db, "events"), where("organizerId", "==", organizerId)));
  return snap.docs.map((d) => ({ ...(d.data() as Event), id: d.id }));
}

export function useEvent(eventId: string | undefined) {
  return useQuery({
    queryKey: ["event", eventId],
    queryFn: () => fetchEvent(eventId as string),
    enabled: !!eventId,
  });
}

export function usePublisherEvents(organizerId: string | undefined) {
  return useQuery({
    queryKey: ["publisherEvents", organizerId],
    queryFn: () => fetchPublisherEvents(organizerId as string),
    enabled: !!organizerId,
  });
}

export function useCategories() {
  return useQuery({ queryKey: ["categories"], queryFn: fetchCategories });
}

export function useOrganizers() {
  return useQuery({ queryKey: ["organizers"], queryFn: fetchOrganizers });
}

export function useEvents() {
  return useQuery({ queryKey: ["events"], queryFn: fetchEvents });
}
