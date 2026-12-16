import { NextResponse } from "next/server";
import { getSession, isAdmin } from "@/lib/auth";
import { db } from "@/lib/db";

/** Admin-only CSV export of Coming Soon contacts. */
export async function GET() {
  const session = await getSession();
  if (!isAdmin(session)) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const rows = await db.comingSoonContact.findMany({ orderBy: { createdAt: "asc" } });
  // Quote every cell and neutralise spreadsheet formula prefixes.
  const cell = (v: string) => `"${(/^[=+\-@]/.test(v) && !/^\+\d/.test(v) ? `'${v}` : v).replace(/"/g, '""')}"`;
  const lines = [
    "submitted_at,email,phone,source,free_trial",
    ...rows.map((r) => [r.createdAt.toISOString(), r.email ?? "", r.phone ?? "", r.source ?? "", r.wantsTrial ? "yes" : ""].map(cell).join(",")),
  ];
  return new NextResponse(lines.join("\n"), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="coming-soon-contacts.csv"',
      "Cache-Control": "no-store",
    },
  });
}
