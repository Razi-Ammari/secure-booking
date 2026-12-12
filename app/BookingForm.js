"use client";

import { useActionState } from "react";
import { createBooking } from "./actions";

export default function BookingForm() {
  const [state, action, pending] = useActionState(createBooking, null);
  const err = state?.errors || {};
  const today = new Date().toISOString().slice(0, 10);

  return (
    <form action={action} className="card" noValidate>
      <label>Name
        <input name="name" autoComplete="name" required maxLength={80} aria-invalid={!!err.name} />
        {err.name && <span className="err">{err.name}</span>}
      </label>
      <label>Email
        <input name="email" type="email" autoComplete="email" required maxLength={120} aria-invalid={!!err.email} />
        {err.email && <span className="err">{err.email}</span>}
      </label>
      <label>Service
        <select name="service" required defaultValue="" aria-invalid={!!err.service}>
          <option value="" disabled>Choose a service</option>
          <option>Website security review</option>
          <option>Cloud setup consultation</option>
          <option>SOC lab walkthrough</option>
        </select>
        {err.service && <span className="err">{err.service}</span>}
      </label>
      <label>Preferred date
        <input name="date" type="date" min={today} suppressHydrationWarning required aria-invalid={!!err.date} />
        {err.date && <span className="err">{err.date}</span>}
      </label>
      <label>Message (optional)
        <textarea name="message" rows={3} maxLength={500} />
        {err.message && <span className="err">{err.message}</span>}
      </label>
      <input name="company" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button disabled={pending}>{pending ? "Saving..." : "Book my slot"}</button>
      {state?.message && <p role="status" className={state.ok ? "ok" : "bad"}>{state.message}</p>}
    </form>
  );
}
