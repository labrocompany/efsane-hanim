import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
} from "firebase/firestore";
import { getFirebaseDb } from "./firebase";
import type { BlogPost } from "./types";

const COLLECTION = "blogPosts";

function mapDoc(id: string, data: Record<string, unknown>): BlogPost {
  return {
    id,
    title: (data.title as string) ?? "",
    excerpt: (data.excerpt as string) ?? "",
    content: (data.content as string) ?? "",
    category: (data.category as string) ?? "",
    imageUrl: data.imageUrl as string | undefined,
    authorUid: (data.authorUid as string) ?? "",
    createdAt: data.createdAt
      ? (data.createdAt as { toMillis: () => number }).toMillis()
      : Date.now(),
    updatedAt: data.updatedAt
      ? (data.updatedAt as { toMillis: () => number }).toMillis()
      : Date.now(),
  };
}

export async function fetchBlogPosts(): Promise<BlogPost[]> {
  const db = getFirebaseDb();
  const q = query(collection(db, COLLECTION), orderBy("createdAt", "desc"));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => mapDoc(d.id, d.data()));
}

export async function fetchBlogPost(id: string): Promise<BlogPost | null> {
  const db = getFirebaseDb();
  const snapshot = await getDoc(doc(db, COLLECTION, id));
  if (!snapshot.exists()) return null;
  return mapDoc(snapshot.id, snapshot.data());
}

function withoutEmptyImage(input: {
  title: string;
  excerpt: string;
  content: string;
  category: string;
  imageUrl?: string;
}) {
  const { title, excerpt, content, category, imageUrl } = input;
  const base = { title, excerpt, content, category };
  return imageUrl ? { ...base, imageUrl } : base;
}

export async function createBlogPost(
  authorUid: string,
  input: { title: string; excerpt: string; content: string; category: string; imageUrl?: string }
): Promise<string> {
  const db = getFirebaseDb();
  const ref = await addDoc(collection(db, COLLECTION), {
    ...withoutEmptyImage(input),
    authorUid,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return ref.id;
}

export async function updateBlogPost(
  id: string,
  authorUid: string,
  input: { title: string; excerpt: string; content: string; category: string; imageUrl?: string }
): Promise<void> {
  const db = getFirebaseDb();
  await updateDoc(doc(db, COLLECTION, id), {
    ...withoutEmptyImage(input),
    authorUid,
    updatedAt: serverTimestamp(),
  });
}

export async function deleteBlogPost(id: string): Promise<void> {
  const db = getFirebaseDb();
  await deleteDoc(doc(db, COLLECTION, id));
}
