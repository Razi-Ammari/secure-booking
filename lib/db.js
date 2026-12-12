import { neon } from "@neondatabase/serverless";

let sqlClient;
let ready;

function sql() {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is not set");
  }
  sqlClient ??= neon(process.env.DATABASE_URL);
  return sqlClient;
}

// Creates the table the first time the app talks to the database.
async function ensureTable() {
  ready ??= sql()`
    CREATE TABLE IF NOT EXISTS bookings (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      service TEXT NOT NULL,
      slot_date DATE NOT NULL,
      message TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
    )`;
  await ready;
}

export async function addBooking({ name, email, service, slotDate, message }) {
  await ensureTable();
  const rows = await sql()`
    INSERT INTO bookings (name, email, service, slot_date, message)
    VALUES (${name}, ${email}, ${service}, ${slotDate}, ${message})
    RETURNING id`;
  return rows[0].id;
}

export async function listBookings() {
  await ensureTable();
  return sql()`
    SELECT id, name, email, service, slot_date, message, created_at
    FROM bookings ORDER BY created_at DESC LIMIT 200`;
}

export async function ping() {
  await sql()`SELECT 1`;
  return true;
}
