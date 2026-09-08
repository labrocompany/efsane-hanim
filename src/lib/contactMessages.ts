import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
} from "firebase/firestore";
import { getFirebaseDb } from "./firebase";
import type { ContactMessage } from "./types";

const COLLECTION = "contactMessages";

function mapDoc(id: string, data: Record<string, unknown>): ContactMessage {
  return {
    id,
    fullName: (data.fullName as string) ?? "",
    email: (data.email as string) ?? "",
    phone: data.phone as string | undefined,
    interestArea: data.interestArea as string | undefined,
    message: (data.message as string) ?? "",
    read: Boolean(data.read),
    createdAt: data.createdAt
      ? (data.createdAt as { toMillis: () => number }).toMillis()
      : Date.now(),
  };
}

export async function submitContactMessage(input: {
  fullName: string;
  email: string;
  phone?: string;
  interestArea?: string;
  message: string;
}): Promise<void> {
  const db = getFirebaseDb();
  const { fullName, email, phone, interestArea, message } = input;
  const base: Record<string, unknown> = { fullName, email, message };
  if (phone) base.phone = phone;
  if (interestArea) base.interestArea = interestArea;
  await addDoc(collection(db, COLLECTION), {
    ...base,
    read: false,
    createdAt: serverTimestamp(),
  });
}

export async function fetchContactMessages(): Promise<ContactMessage[]> {
  const db = getFirebaseDb();
  const q = query(collection(db, COLLECTION), orderBy("createdAt", "desc"));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => mapDoc(d.id, d.data()));
}

export async function setContactMessageRead(id: string, read: boolean): Promise<void> {
  const db = getFirebaseDb();
  await updateDoc(doc(db, COLLECTION, id), { read });
}

export async function deleteContactMessage(id: string): Promise<void> {
  const db = getFirebaseDb();
  await deleteDoc(doc(db, COLLECTION, id));
}
