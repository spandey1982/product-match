import { NextResponse } from "next/server";
import { getSession, isAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { parseArray } from "@/lib/serialize";

/** Admin-only CSV export of anonymous at-home trial feedback. */
export async function GET() {
  const session = await getSession();
  if (!isAdmin(session)) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  const rows = await db.homeTrialFeedback.findMany({ orderBy: { createdAt: "asc" } });
  const esc = (v: string) => `"${v.replace(/"/g, '""')}"`;
  const lines = [
    "submitted_at,source,situations,notice,priorities,likelihood,locality",
    ...rows.map((r) =>
      [
        r.createdAt.toISOString(),
        r.source ?? "",
        parseArray(r.situations).join("|"),
        r.notice ?? "",
        parseArray(r.priorities).join("|"),
        r.likelihood ?? "",
        r.locality ?? "",
      ]
        .map((c) => (/^[=+\-@]/.test(c) ? esc(`'${c}`) : esc(c)))
        .join(","),
    ),
  ];
  return new NextResponse(lines.join("\n"), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="home-trial-feedback.csv"',
      "Cache-Control": "no-store",
    },
  });
}
