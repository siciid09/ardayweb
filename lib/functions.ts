// lib/functions.ts
// The website uses the SAME Cloud Functions as the mobile app (codebase "arday-v2").
// All secret keys (WaafiPay, R2, AI) stay in Firebase Secret Manager. Nothing
// secret is ever shipped to the browser or stored in this project.
import { getFunctions, httpsCallable } from "firebase/functions";
import { FirebaseError } from "firebase/app";
import { app } from "@/lib/firebase";

const region = process.env.NEXT_PUBLIC_FIREBASE_FUNCTIONS_REGION || "us-central1";
export const functions = getFunctions(app, region);

/** Calls a Cloud Function and returns its data. Throws an Error with a readable message. */
export async function callFunction<TReq, TRes>(name: string, data: TReq, timeoutMs = 70_000): Promise<TRes> {
  try {
    const fn = httpsCallable<TReq, TRes>(functions, name, { timeout: timeoutMs });
    const res = await fn(data);
    return res.data;
  } catch (e) {
    if (e instanceof FirebaseError) {
      // "functions/internal" etc. → show the server message when it is useful.
      throw new Error(e.message && e.message !== "internal" ? e.message : "Server error. Please try again.");
    }
    throw e instanceof Error ? e : new Error(String(e));
  }
}

// ---------- Payments (WaafiPay, same flow as the app) ----------
export type PlanId = "monthly" | "yearly" | "lifetime";
export type PaymentResult = { status: "approved" | "failed" | "unconfirmed"; message?: string; premiumUntil?: string | null };

/** A random id the server uses as the WaafiPay requestId (A-Z a-z 0-9, 20 chars). */
export function newPaymentId(): string {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  const bytes = new Uint8Array(20);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => chars[b % chars.length]).join("");
}

/** Starts a WaafiPay payment. The student approves it with their PIN on the phone. */
export function startWaafiPayment(plan: PlanId, phone: string) {
  // The server waits for the PIN (up to ~150s), so allow a long timeout.
  return callFunction<{ paymentId: string; plan: PlanId; phone: string }, PaymentResult>(
    "createWaafiPayment",
    { paymentId: newPaymentId(), plan, phone },
    175_000
  );
}

/** Normalises a Somali phone to 252XXXXXXXXX (accepts 061..., 63..., +252..., 00252...). */
export function normaliseSomaliPhone(input: string): string {
  let d = input.replace(/\D/g, "");
  if (d.startsWith("00")) d = d.slice(2);
  if (d.startsWith("252") || d.startsWith("253")) return d;
  if (d.startsWith("0")) d = d.slice(1);
  return "252" + d;
}

// ---------- Referral reward (server checks the friends) ----------
export function claimReferralReward() {
  return callFunction<Record<string, never>, { status: string; days: number; premiumUntil: string }>(
    "claimReferralReward",
    {}
  );
}
