"use client";

import { useRef, useState, type FormEvent } from "react";
import {
  LIKELIHOOD,
  MAX_LOCALITY,
  MAX_PRIORITIES,
  NOTICE,
  PRIORITIES,
  SITUATIONS,
  type Option,
} from "@/lib/home-trial/feedback";

type Status = "idle" | "sending" | "done";

function toggle(list: string[], id: string): string[] {
  return list.includes(id) ? list.filter((x) => x !== id) : [...list, id];
}

function Chips({
  legend,
  name,
  type,
  options,
  value,
  onChange,
  hint,
  isDisabled,
}: {
  legend: string;
  name: string;
  type: "checkbox" | "radio";
  options: Option[];
  value: string[];
  onChange: (id: string) => void;
  hint?: string;
  isDisabled?: (id: string) => boolean;
}) {
  return (
    <fieldset className="ht-q">
      <legend>{legend}</legend>
      {hint && <p className="ht-hint">{hint}</p>}
      <div className="ht-chips">
        {options.map((o) => (
          <label key={o.id} className="ht-chip">
            <input
              type={type}
              name={name}
              checked={value.includes(o.id)}
              disabled={isDisabled?.(o.id) ?? false}
              onChange={() => onChange(o.id)}
            />
            <span>{o.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function FeedbackForm({ source }: { source: string | null }) {
  const [situations, setSituations] = useState<string[]>([]);
  const [notice, setNotice] = useState<string[]>([]);
  const [priorities, setPriorities] = useState<string[]>([]);
  const [likelihood, setLikelihood] = useState<string[]>([]);
  const [locality, setLocality] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const honeypot = useRef<HTMLInputElement>(null);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (status === "sending") return;
    const empty =
      !situations.length && !notice.length && !priorities.length && !likelihood.length && !locality.trim();
    if (empty) {
      setError("Answer any one question to send feedback.");
      return;
    }
    setError(null);
    setStatus("sending");
    try {
      const res = await fetch("/api/public/home-trial-feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source,
          situations,
          notice: notice[0] ?? null,
          priorities,
          likelihood: likelihood[0] ?? null,
          locality: locality.trim() || null,
          website: honeypot.current?.value ?? "",
        }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as { error?: string } | null;
        throw new Error(data?.error ?? "We couldn't save your answers. Please try again.");
      }
      setStatus("done");
    } catch (err) {
      // Answers stay in state so the visitor can simply retry.
      setError(err instanceof Error ? err.message : "We couldn't save your answers. Please try again.");
      setStatus("idle");
    }
  }

  if (status === "done") {
    return (
      <div className="ht-thanks" role="status">
        <p>Thanks. Your answers will help us decide how to run the first trial.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="ht-form">
      <Chips
        legend="Think back to the last time this would have helped. What was happening?"
        name="situations"
        type="checkbox"
        options={SITUATIONS}
        value={situations}
        onChange={(id) => setSituations((l) => toggle(l, id))}
        hint="Choose any that fit."
      />
      <Chips
        legend="How much notice would have made it useful?"
        name="notice"
        type="radio"
        options={NOTICE}
        value={notice}
        onChange={(id) => setNotice([id])}
      />
      <Chips
        legend="What would matter most before you tried it?"
        name="priorities"
        type="checkbox"
        options={PRIORITIES}
        value={priorities}
        onChange={(id) => setPriorities((l) => toggle(l, id))}
        hint={`Choose up to ${MAX_PRIORITIES}.`}
        isDisabled={(id) => priorities.length >= MAX_PRIORITIES && !priorities.includes(id)}
      />
      <Chips
        legend="If we ran a small trial near you, how likely would you be to try it?"
        name="likelihood"
        type="radio"
        options={LIKELIHOOD}
        value={likelihood}
        onChange={(id) => setLikelihood([id])}
      />
      <div className="ht-q">
        <label htmlFor="ht-locality" className="ht-legend">
          Your locality or neighbourhood
        </label>
        <p className="ht-hint" id="ht-locality-hint">
          Optional. A broad area is enough. Please don’t include your address.
        </p>
        <input
          id="ht-locality"
          type="text"
          value={locality}
          maxLength={MAX_LOCALITY}
          autoComplete="off"
          aria-describedby="ht-locality-hint"
          onChange={(e) => setLocality(e.target.value)}
        />
      </div>

      {/* Honeypot: hidden from people, tempting to bots. */}
      <div className="ht-trap" aria-hidden="true">
        <label>
          Leave this empty
          <input ref={honeypot} type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {error && (
        <p className="ht-error" role="alert">
          {error}
        </p>
      )}
      <button type="submit" className="ht-submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send anonymous feedback"}
      </button>
      <p className="ht-hint">
        Every question is optional. We don’t ask for your name or contact details, and we won’t contact you
        about your answers.
      </p>
    </form>
  );
}
