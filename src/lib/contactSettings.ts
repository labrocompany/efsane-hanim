import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
import { getFirebaseDb } from "./firebase";
import type { ContactSettings } from "./types";

const COLLECTION = "siteSettings";
const DOC_ID = "contact";

export async function fetchContactSettings(): Promise<ContactSettings | null> {
  const db = getFirebaseDb();
  const snapshot = await getDoc(doc(db, COLLECTION, DOC_ID));
  if (!snapshot.exists()) return null;
  const data = snapshot.data();
  return {
    phone: (data.phone as string) ?? "",
    email: (data.email as string) ?? "",
    address: (data.address as string) ?? "",
    officeDescription: (data.officeDescription as string) ?? "",
    mapQuery: (data.mapQuery as string) ?? "",
  };
}

export async function saveContactSettings(settings: ContactSettings): Promise<void> {
  const db = getFirebaseDb();
  await setDoc(doc(db, COLLECTION, DOC_ID), {
    ...settings,
    updatedAt: serverTimestamp(),
  });
}
