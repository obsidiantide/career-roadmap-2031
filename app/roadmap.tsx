"use client";

import { useSyncExternalStore } from "react";
import { GOAL, YEARS, type Milestone } from "./roadmap-data";

const STORAGE_KEY = "career-roadmap-2031:done";
const EMPTY = "{}";

const listeners = new Set<() => void>();

function subscribe(cb: () => void) {
  listeners.add(cb);
  window.addEventListener("storage", cb);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", cb);
  };
}

function getSnapshot(): string {
  return localStorage.getItem(STORAGE_KEY) ?? EMPTY;
}

function getServerSnapshot(): string | null {
  return null;
}

function parse(raw: string | null): Record<string, boolean> {
  if (!raw) return {};
  try {
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

export function Roadmap() {
  const raw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const ready = raw !== null;
  const done = parse(raw);

  function toggle(id: string) {
    const next = { ...done, [id]: !done[id] };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    listeners.forEach((cb) => cb());
  }

  const all = YEARS.flatMap((y) => [...y.skills, ...y.projects]);
  const total = all.length;
  const completed = all.filter((m) => done[m.id]).length;
  const percent = Math.round((completed / total) * 100);

  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-12">
      <header className="mb-10">
        <p className="text-sm uppercase tracking-widest text-emerald-600">
          Карьерный роадмап 2027–2031
        </p>
        <h1 className="mt-2 text-3xl font-bold sm:text-4xl">{GOAL}</h1>
        <div className="mt-6" aria-live="polite">
          <div className="mb-1 flex justify-between text-sm">
            <span>Прогресс</span>
            <span>
              {ready ? `${completed} / ${total} (${percent}%)` : "…"}
            </span>
          </div>
          <div
            className="h-2 overflow-hidden rounded-full bg-black/10 dark:bg-white/15"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={ready ? percent : 0}
          >
            <div
              className="h-full bg-emerald-500 transition-all"
              style={{ width: `${ready ? percent : 0}%` }}
            />
          </div>
        </div>
      </header>

      <ol className="space-y-10 border-l-2 border-emerald-500/40 pl-6">
        {YEARS.map((y) => (
          <li key={y.year} className="relative">
            <span className="absolute -left-[33px] top-1 h-4 w-4 rounded-full bg-emerald-500 ring-4 ring-background" />
            <h2 className="text-2xl font-semibold">
              {y.year} <span className="font-normal opacity-70">— {y.title}</span>
            </h2>
            <p className="mt-1 opacity-80">{y.focus}</p>

            <Group title="Навыки" items={y.skills} done={done} onToggle={toggle} />
            <Group title="Проекты" items={y.projects} done={done} onToggle={toggle} />

            <p className="mt-4 rounded-lg bg-emerald-500/10 px-4 py-3 text-sm">
              <strong>Контрольная точка:</strong> {y.checkpoint}
            </p>
          </li>
        ))}
      </ol>
    </main>
  );
}

function Group({
  title,
  items,
  done,
  onToggle,
}: {
  title: string;
  items: Milestone[];
  done: Record<string, boolean>;
  onToggle: (id: string) => void;
}) {
  return (
    <div className="mt-4">
      <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide opacity-60">
        {title}
      </h3>
      <ul className="space-y-1.5">
        {items.map((m) => (
          <li key={m.id}>
            <label className="flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                className="mt-1 h-4 w-4 accent-emerald-600"
                checked={!!done[m.id]}
                onChange={() => onToggle(m.id)}
              />
              <span className={done[m.id] ? "line-through opacity-50" : ""}>
                {m.text}
              </span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}
