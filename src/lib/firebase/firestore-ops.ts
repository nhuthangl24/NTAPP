import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  setDoc,
  updateDoc,
} from "firebase/firestore/lite";
import { GUIDE_ITEMS } from "@/data/guides";
import { SOFTWARE_ITEMS } from "@/data/software";
import {
  ALLOWED_ADMIN_EMAIL,
  isAuthorizedAdminUser,
} from "@/lib/firebase/admin-auth";
import {
  getFirebaseClientAuth,
  getFirestoreDb,
  isFirebaseConfigured,
  NTAPP_COLLECTIONS,
} from "@/lib/firebase/config";
import type { AdminActivityItem } from "@/types/admin";
import type { ResourceItem } from "@/types/catalog";
import type { GuideItem } from "@/types/guide";

function assertAuthorizedAdmin(): void {
  if (!isFirebaseConfigured()) {
    throw new Error("Firebase is not configured.");
  }
  const currentUser = getFirebaseClientAuth().currentUser;
  if (!isAuthorizedAdminUser(currentUser)) {
    throw new Error(
      `Unauthorized: Chỉ Gmail ${ALLOWED_ADMIN_EMAIL} mới được phép thay đổi dữ liệu Admin.`
    );
  }
}

export async function saveResourceToFirestore(item: ResourceItem): Promise<void> {
  assertAuthorizedAdmin();
  const db = getFirestoreDb();
  const docRef = doc(db, NTAPP_COLLECTIONS.resources, item.slug);
  await setDoc(docRef, {
    ...item,
    id: item.id || item.slug,
  });
}

export async function updateResourceStatusInFirestore(
  slug: string,
  status: "published" | "draft"
): Promise<void> {
  assertAuthorizedAdmin();
  const db = getFirestoreDb();
  await updateDoc(doc(db, NTAPP_COLLECTIONS.resources, slug), { status });
}

export async function deleteResourceFromFirestore(slug: string): Promise<void> {
  assertAuthorizedAdmin();
  const db = getFirestoreDb();
  await deleteDoc(doc(db, NTAPP_COLLECTIONS.resources, slug));
}

export async function saveGuideToFirestore(guide: GuideItem): Promise<void> {
  assertAuthorizedAdmin();
  const db = getFirestoreDb();
  await setDoc(doc(db, NTAPP_COLLECTIONS.guides, guide.slug), {
    ...guide,
    id: guide.id || guide.slug,
  });
}

export async function deleteGuideFromFirestore(slug: string): Promise<void> {
  assertAuthorizedAdmin();
  const db = getFirestoreDb();
  await deleteDoc(doc(db, NTAPP_COLLECTIONS.guides, slug));
}

export async function recordAdminActivity(
  titleVi: string,
  titleEn: string
): Promise<void> {
  if (!isFirebaseConfigured()) return;
  if (!isAuthorizedAdminUser(getFirebaseClientAuth().currentUser)) return;
  try {
    const db = getFirestoreDb();
    const now = new Date();
    const id = `act-${now.getTime()}`;
    const day = String(now.getDate()).padStart(2, "0");
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const entry: AdminActivityItem & { createdAtMs: number } = {
      id,
      title: { vi: titleVi, en: titleEn },
      dateLabel: `${day}/${month}`,
      createdAtMs: now.getTime(),
    };
    await setDoc(doc(db, NTAPP_COLLECTIONS.activities, id), entry);
  } catch {
    // Non-fatal if activity logging fails
  }
}

export async function seedStarterResourceToFirestore(): Promise<number> {
  assertAuthorizedAdmin();
  const db = getFirestoreDb();
  const [resSnap, guideSnap] = await Promise.all([
    getDocs(collection(db, NTAPP_COLLECTIONS.resources)),
    getDocs(collection(db, NTAPP_COLLECTIONS.guides)),
  ]);
  let count = 0;
  for (const item of SOFTWARE_ITEMS) {
    const exists = resSnap.docs.some((d) => d.id === item.slug);
    if (!exists) {
      await setDoc(doc(db, NTAPP_COLLECTIONS.resources, item.slug), item);
      count += 1;
    }
  }
  for (const guide of GUIDE_ITEMS) {
    const exists = guideSnap.docs.some((d) => d.id === guide.slug);
    if (!exists) {
      await setDoc(doc(db, NTAPP_COLLECTIONS.guides, guide.slug), guide);
      count += 1;
    }
  }
  if (count > 0) {
    await recordAdminActivity(
      `Đồng bộ ${count} mục NT Theme lên Firestore`,
      `Synced ${count} NT Theme item(s) to Firestore`
    );
  }
  return count;
}
