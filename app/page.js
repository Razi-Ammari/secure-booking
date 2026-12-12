import BookingForm from "./BookingForm";

export default function Home() {
  return (
    <main>
      <p className="tag">Full-stack demo</p>
      <h1>Book a 30-minute session (v1.1 bad update)</h1>
      <p className="lead">Choose a service and a date. Your booking is validated on the server and saved in a Postgres database.</p>
      <BookingForm />
    </main>
  );
}
