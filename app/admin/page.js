import { isAdmin, adminLogout } from "../actions";
import { listBookings } from "@/lib/db";
import AdminLogin from "./AdminLogin";

export const dynamic = "force-dynamic";
export const metadata = { title: "Admin | Secure Booking", robots: { index: false } };

export default async function Admin() {
  if (!(await isAdmin())) {
    return (
      <main>
        <p className="tag">Admin</p>
        <h1>Bookings</h1>
        <AdminLogin />
      </main>
    );
  }
  const rows = await listBookings();
  return (
    <main>
      <p className="tag">Admin</p>
      <h1>Bookings ({rows.length})</h1>
      <form action={adminLogout}><button className="ghost">Log out</button></form>
      <div className="table">
        <table>
          <thead><tr><th>#</th><th>Name</th><th>Email</th><th>Service</th><th>Date</th><th>Message</th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id}>
                <td>{r.id}</td><td>{r.name}</td><td>{r.email}</td><td>{r.service}</td>
                <td>{new Date(r.slot_date).toISOString().slice(0, 10)}</td><td>{r.message || "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
