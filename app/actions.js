"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { timingSafeEqual, createHmac } from "node:crypto";
import { addBooking } from "@/lib/db";

const SERVICES = ["Website security review", "Cloud setup consultation", "SOC lab walkthrough"];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function createBooking(prevState, formData) {
  // Honeypot: real visitors never fill this hidden field.
  if (formData.get("company")) return { ok: true, message: "Thanks! Your booking was received." };

  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim().toLowerCase();
  const service = String(formData.get("service") || "");
  const slotDate = String(formData.get("date") || "");
  const message = String(formData.get("message") || "").trim();

  const errors = {};
  if (name.length < 2 || name.length > 80) errors.name = "Please enter your name (2 to 80 characters).";
  if (!EMAIL_RE.test(email) || email.length > 120) errors.email = "Please enter a valid email address.";
  if (!SERVICES.includes(service)) errors.service = "Please choose a service.";
  const today = new Date().toISOString().slice(0, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(slotDate) || slotDate < today) errors.date = "Please choose today or a future date.";
  if (message.length > 500) errors.message = "Message is limited to 500 characters.";
  if (Object.keys(errors).length) return { ok: false, errors, message: "Please fix the highlighted fields." };

  try {
    const id = await addBooking({ name, email, service, slotDate, message: message || null });
    return { ok: true, message: `Thanks ${name}! Booking #${id} is confirmed for ${slotDate}.` };
  } catch (err) {
    console.error("Booking failed:", err);
    return { ok: false, message: "Sorry, the booking could not be saved. Please try again later." };
  }
}

// The cookie holds a signature derived from the key, never the key itself.
function sessionToken() {
  return createHmac("sha256", process.env.ADMIN_KEY).update("admin-session-v1").digest("hex");
}

function sameSecret(a, b) {
  const x = Buffer.from(String(a));
  const y = Buffer.from(String(b));
  return x.length === y.length && timingSafeEqual(x, y);
}

export async function adminLogin(prevState, formData) {
  const key = String(formData.get("key") || "");
  if (!process.env.ADMIN_KEY || !sameSecret(key, process.env.ADMIN_KEY)) {
    return { error: "Wrong admin key." };
  }
  const jar = await cookies();
  jar.set("admin", sessionToken(), {
    httpOnly: true, secure: true, sameSite: "strict", path: "/admin", maxAge: 60 * 60
  });
  redirect("/admin");
}

export async function adminLogout() {
  const jar = await cookies();
  jar.delete({ name: "admin", path: "/admin" });
  redirect("/admin");
}

export async function isAdmin() {
  const jar = await cookies();
  const c = jar.get("admin")?.value;
  return Boolean(c && process.env.ADMIN_KEY && sameSecret(c, sessionToken()));
}
