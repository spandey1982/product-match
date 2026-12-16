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
  const today = istDay();
  const [rows, total, byDay, bySource, byDevice, allTime, glimpse, taps] = await Promise.all([
    db.comingSoonContact.findMany({ orderBy: { createdAt: "desc" }, take: 500 }),
    db.comingSoonContact.count(),
    db.comingSoonVisitDay.groupBy({ by: ["day"], _sum: { visits: true }, orderBy: { day: "desc" }, take: 14 }),
    db.comingSoonVisitDay.groupBy({ by: ["source"], _sum: { visits: true }, orderBy: { _sum: { visits: "desc" } } }),
    db.comingSoonVisitDay.groupBy({ by: ["device"], _sum: { visits: true } }),
    db.comingSoonVisitDay.aggregate({ _sum: { visits: true } }),
    db.comingSoonClickDay.groupBy({ by: ["day"], where: { target: "glimpse" }, _sum: { clicks: true }, orderBy: { day: "desc" }, take: 14 }),
    db.comingSoonClickDay.groupBy({ by: ["target"], _sum: { clicks: true } }),
  ]);
  const tapsOf = (t: string) => taps.find((x) => x.target === t)?._sum.clicks ?? 0;
  const glimpseTotal = glimpse.reduce((n, d) => n + (d._sum.clicks ?? 0), 0);
  const glimpseToday = glimpse.find((d) => d.day === today)?._sum.clicks ?? 0;
  const todayVisits = byDay.find((d) => d.day === today)?._sum.visits ?? 0;
  return (
    <div className="mx-auto max-w-4xl space-y-6 p-6">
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
        <p className="mb-3 text-sm text-gray-600">
          Today: <strong>{todayVisits}</strong> · All time: <strong>{allTime._sum.visits ?? 0}</strong>. One count per
          browser session; bots skipped; nothing identifying is stored. Browsers opened once with <code>?internal=1</code> are excluded.
        </p>
        <div className="grid gap-6 md:grid-cols-3 text-sm">
          <div>
            <h3 className="mb-1 font-medium">By day (last 14)</h3>
            <ul className="space-y-1">
              {byDay.map((d) => (
                <li key={d.day} className="flex justify-between border-b py-1">
                  <span>{d.day}</span>
                  <span className="font-mono">{d._sum.visits ?? 0}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mb-1 font-medium">By arrival (?src=)</h3>
            <ul className="space-y-1">
              {bySource.map((d) => (
                <li key={d.source} className="flex justify-between border-b py-1">
                  <span>{d.source}</span>
                  <span className="font-mono">{d._sum.visits ?? 0}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mb-1 font-medium">By device</h3>
            <ul className="space-y-1">
              {byDevice.map((d) => (
                <li key={d.device} className="flex justify-between border-b py-1">
                  <span>{d.device}</span>
                  <span className="font-mono">{d._sum.visits ?? 0}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div>
        <h2 className="mb-2 font-medium">&ldquo;Have a glimpse&rdquo; link clicks</h2>
        <p className="text-sm text-gray-600">
          Today: <strong>{glimpseToday}</strong> · Last 14 days: <strong>{glimpseTotal}</strong>. Counted per tap; bots and
          internal browsers skipped.
        </p>
        <p className="mt-1 text-sm text-gray-600">
          Free trial button taps (all time): <strong>{tapsOf("trial")}</strong> · WhatsApp trial taps:{" "}
          <strong>{tapsOf("trial-whatsapp")}</strong>
        </p>
      </div>
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b">
            <th className="py-2 pr-3">When</th>
            <th className="pr-3">Email</th>
            <th className="pr-3">Contact number</th>
            <th className="pr-3">Source</th>
            <th>Free trial</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id} className={r.wantsTrial ? "border-b bg-amber-50" : "border-b"}>
              <td className="py-2 pr-3 whitespace-nowrap">{r.createdAt.toISOString().slice(0, 16).replace("T", " ")}</td>
              <td className="pr-3">{r.email ?? "—"}</td>
              <td className="pr-3">{r.phone ?? "—"}</td>
              <td className="pr-3">{r.source ?? "—"}</td>
              <td>{r.wantsTrial ? <strong className="text-red-700">Yes</strong> : "—"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
