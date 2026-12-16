import { notFound } from "next/navigation";
import { getSession, isAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { istDay } from "@/lib/mentis-coming-soon/visits";

export const metadata = { title: "Coming Soon contacts — Internal" };
export const dynamic = "force-dynamic";

/** Admin-only (404 otherwise): contacts left on the Coming Soon page, newest first. */
export default async function ComingSoonContactsPage() {
  const session = await getSession();
  if (!isAdmin(session)) notFound();
  const [rows, total, visitDays] = await Promise.all([
    db.comingSoonContact.findMany({ orderBy: { createdAt: "desc" }, take: 500 }),
    db.comingSoonContact.count(),
    db.comingSoonVisitDay.findMany({ orderBy: { day: "desc" }, take: 14 }),
  ]);
  const allTime = await db.comingSoonVisitDay.aggregate({ _sum: { visits: true } });
  const today = istDay();
  const todayVisits = visitDays.find((d) => d.day === today)?.visits ?? 0;
  return (
    <div className="mx-auto max-w-3xl space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Coming Soon contacts</h1>
          <p className="text-sm text-gray-600">{total} submissions (showing newest 500).</p>
        </div>
        <a href="/api/admin/coming-soon-contacts/export" className="rounded bg-gray-900 px-3 py-2 text-sm text-white">
          Export CSV
        </a>
      </div>
      <div>
        <h2 className="mb-2 font-medium">Visits to the Coming Soon page</h2>
        <p className="mb-2 text-sm text-gray-600">
          Today: <strong>{todayVisits}</strong> · All time: <strong>{allTime._sum.visits ?? 0}</strong>. One count per
          browser session; bots skipped; nothing identifying is stored.
        </p>
        <ul className="space-y-1 text-sm">
          {visitDays.map((d) => (
            <li key={d.day} className="flex justify-between border-b py-1">
              <span>{d.day}</span>
              <span className="font-mono">{d.visits}</span>
            </li>
          ))}
        </ul>
      </div>
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b">
            <th className="py-2 pr-3">When</th>
            <th className="pr-3">Email</th>
            <th>Contact number</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id} className="border-b">
              <td className="py-2 pr-3 whitespace-nowrap">{r.createdAt.toISOString().slice(0, 16).replace("T", " ")}</td>
              <td className="pr-3">{r.email ?? "—"}</td>
              <td>{r.phone ?? "—"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
