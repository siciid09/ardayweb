// lib/authFetch.ts
// fetch() that adds the signed-in user's Firebase ID token, for /api/admin/* routes.
import { auth } from "@/lib/firebase";

export async function authFetch(input: string, init: RequestInit = {}): Promise<Response> {
  const user = auth.currentUser;
  if (!user) throw new Error("Please sign in again.");
  const token = await user.getIdToken();
  const headers = new Headers(init.headers);
  headers.set("Authorization", `Bearer ${token}`);
  return fetch(input, { ...init, headers });
}
