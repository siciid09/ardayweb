// lib/apiAuth.ts
// Shared check for /api/admin/* routes: the caller must send
// "Authorization: Bearer <Firebase ID token>" and have an admin role.
import { NextResponse } from "next/server";
import { getAuth } from "firebase-admin/auth";
import { adminDb } from "@/lib/firebaseAdmin";

export const ADMIN_ROLES = ["admin", "sadmin", "badmin", "hoadmin", "reagent"];

type Ok = { uid: string; role: string };

/** Returns the admin's uid/role, or a NextResponse error to send back. */
export async function requireAdmin(req: Request, roles: string[] = ADMIN_ROLES): Promise<Ok | NextResponse> {
  if (!adminDb) return NextResponse.json({ error: "Database not initialized" }, { status: 500 });
  const header = req.headers.get("authorization") || "";
  if (!header.startsWith("Bearer ")) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  let uid: string;
  try {
    uid = (await getAuth().verifyIdToken(header.slice(7))).uid;
  } catch {
    return NextResponse.json({ error: "Invalid or expired token." }, { status: 401 });
  }
  const snap = await adminDb.collection("users").doc(uid).get();
  const role = String(snap.data()?.role || "").trim().toLowerCase();
  if (!roles.includes(role)) return NextResponse.json({ error: "Forbidden." }, { status: 403 });
  return { uid, role };
}

