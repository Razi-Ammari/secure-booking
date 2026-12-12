"use client";

import { useActionState } from "react";
import { adminLogin } from "../actions";

export default function AdminLogin() {
  const [state, action, pending] = useActionState(adminLogin, null);
  return (
    <form action={action} className="card">
      <label>Admin key
        <input name="key" type="password" autoComplete="current-password" required />
      </label>
      <button disabled={pending}>{pending ? "Checking..." : "Open bookings"}</button>
      {state?.error && <p role="alert" className="bad">{state.error}</p>}
    </form>
  );
}
