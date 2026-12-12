import "./globals.css";

export const metadata = {
  title: "Secure Booking | Razi Ammari",
  description: "A small full-stack booking app: Next.js, Postgres and Vercel, with environment variables and rollback."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="wrap">{children}</div>
        <footer className="wrap foot">
          Built by Razi Ammari &middot; Next.js + Neon Postgres on Vercel &middot; version {process.env.NEXT_PUBLIC_APP_VERSION || "1.0.0"}
        </footer>
      </body>
    </html>
  );
}
