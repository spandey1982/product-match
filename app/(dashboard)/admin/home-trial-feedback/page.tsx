import { notFound } from "next/navigation";
import { getSession, isAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { parseArray } from "@/lib/serialize";
import { LIKELIHOOD, NOTICE, PRIORITIES, SITUATIONS, type Option } from "@/lib/home-trial/feedback";

export const metadata = { title: "At-home trial feedback — Internal" };
export const dynamic = "force-dynamic";

function label(opts: Option[], id: string | null): string {
  return opts.find((o) => o.id === id)?.label ?? id ?? "—";
}

/** Admin-only (404 otherwise): anonymous at-home trial feedback, newest first. */
export default async function HomeTrialFeedbackPage() {
  const session = await getSession();
  if (!isAdmin(session)) notFound();

  const rows = await db.homeTrialFeedback.findMany({ orderBy: { createdAt: "desc" }, take: 500 });
  const total = await db.homeTrialFeedback.count();

  const tally = (opts: Option[], pick: (r: (typeof rows)[number]) => string[]) =>
    opts.map((o) => ({ o, n: rows.filter((r) => pick(r).includes(o.id)).length }));

  const sections: { title: string; data: { o: Option; n: number }[] }[] = [
    { title: "Situation", data: tally(SITUATIONS, (r) => parseArray(r.situations)) },
    { title: "Notice", data: tally(NOTICE, (r) => (r.notice ? [r.notice] : [])) },
    { title: "Matters most", data: tally(PRIORITIES, (r) => parseArray(r.priorities)) },
    { title: "Likelihood", data: tally(LIKELIHOOD, (r) => (r.likelihood ? [r.likelihood] : [])) },
  ];

  return (
    <div className="mx-auto max-w-5xl space-y-8 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">At-home trial feedback</h1>
          <p className="text-sm text-gray-600">{total} anonymous submissions (showing newest 500).</p>
        </div>
        <a href="/api/admin/home-trial-feedback/export" className="rounded bg-gray-900 px-3 py-2 text-sm text-white">
          Export CSV
        </a>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {sections.map((s) => (
          <div key={s.title}>
            <h2 className="mb-2 font-medium">{s.title}</h2>
            <ul className="space-y-1 text-sm">
              {s.data.map(({ o, n }) => (
                <li key={o.id} className="flex justify-between border-b py-1">
                  <span>{o.label}</span>
                  <span className="font-mono">{n}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b">
              <th className="py-2 pr-3">When</th>
              <th className="pr-3">Source</th>
              <th className="pr-3">Situation</th>
              <th className="pr-3">Notice</th>
              <th className="pr-3">Matters</th>
              <th className="pr-3">Likelihood</th>
              <th>Locality</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-b align-top">
                <td className="py-2 pr-3 whitespace-nowrap">{r.createdAt.toISOString().slice(0, 16).replace("T", " ")}</td>
                <td className="pr-3">{r.source ?? "—"}</td>
                <td className="pr-3">{parseArray(r.situations).map((i) => label(SITUATIONS, i)).join("; ") || "—"}</td>
                <td className="pr-3">{label(NOTICE, r.notice)}</td>
                <td className="pr-3">{parseArray(r.priorities).map((i) => label(PRIORITIES, i)).join("; ") || "—"}</td>
                <td className="pr-3">{label(LIKELIHOOD, r.likelihood)}</td>
                <td>{r.locality ?? "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
