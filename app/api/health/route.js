import { ping } from "@/lib/db";

export const dynamic = "force-dynamic";

// Used after each deploy (and after a rollback) to confirm which version is live and that the database answers.
export async function GET() {
  let database = "ok";
  try { await ping(); } catch { database = "error"; }
  return Response.json({
    status: database === "ok" ? "ok" : "degraded",
    version: process.env.NEXT_PUBLIC_APP_VERSION || "1.0.0",
    commit: (process.env.VERCEL_GIT_COMMIT_SHA || "local").slice(0, 7),
    database
  }, { status: database === "ok" ? 200 : 503 });
}
