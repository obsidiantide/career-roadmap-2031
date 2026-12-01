"use client";

import { useState, useSyncExternalStore } from "react";
import { Chart } from "./chart";
import { Globe } from "./globe";
import {
  SOURCE_TOPICS,
  YEARS,
  type Milestone,
  type Year,
} from "./roadmap-data";

// v2: после смены состава пунктов старые отметки больше не подходят.
const STORAGE_KEY = "career-roadmap-2031:done:v2";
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

function notify() {
  listeners.forEach((cb) => cb());
}

const items = (y: Year) => [...y.skills, ...y.projects];

const shortUrl = (url: string) =>
  url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

function matches(m: Milestone, q: string) {
  if (!q) return true;
  const hay = `${m.text} ${m.resource?.title ?? ""} ${m.resource?.url ?? ""}`;
  return hay.toLowerCase().includes(q);
}

export function Roadmap() {
  const raw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const done = parse(raw);
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();

  function toggle(id: string) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...done, [id]: !done[id] }));
    notify();
  }

  function reset() {
    if (!window.confirm("Сбросить весь прогресс?")) return;
    localStorage.removeItem(STORAGE_KEY);
    notify();
  }

  const fractions = YEARS.map((y) => {
    const list = items(y);
    return list.filter((m) => done[m.id]).length / list.length;
  });
  const total = YEARS.reduce((sum, y) => sum + items(y).length, 0);
  const completed = YEARS.reduce(
    (sum, y) => sum + items(y).filter((m) => done[m.id]).length,
    0,
  );
  const percent = Math.round((completed / total) * 100);
  const t = fractions.reduce((a, b) => a + b, 0) / YEARS.length;

  const visible = YEARS.map((y, i) => ({
    year: y,
    fraction: fractions[i],
    skills: y.skills.filter((m) => matches(m, q)),
    projects: y.projects.filter((m) => matches(m, q)),
  })).filter((v) => v.skills.length + v.projects.length > 0);

  return (
    <div className="mx-auto w-full max-w-4xl px-5 sm:px-8">
      <nav className="flex items-center justify-between py-6 text-sm">
        <a href="#top" className="flex items-center gap-2.5 font-medium">
          <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden>
            <circle cx="11" cy="11" r="10" fill="none" stroke="currentColor" strokeOpacity="0.6" />
            <ellipse cx="11" cy="11" rx="4" ry="10" fill="none" stroke="currentColor" strokeOpacity="0.6" />
            <path d="M1 11h20" stroke="currentColor" strokeOpacity="0.6" />
          </svg>
          Карьерный роадмап
        </a>
        <a
          href="https://github.com/obsidiantide/career-roadmap-2031"
          className="text-muted transition-colors hover:text-ink"
        >
          GitHub ↗
        </a>
      </nav>

      <header
        id="top"
        className="relative flex min-h-[26rem] flex-col items-center justify-center overflow-hidden py-16 text-center sm:min-h-[32rem]"
      >
        <Globe />
        <h1 className="relative text-[clamp(2.6rem,8vw,5rem)] font-semibold leading-[0.98] tracking-[-0.05em]">
          Я хочу стать
          <br />
          ML-инженером
        </h1>
        <label className="relative mt-9 flex w-full max-w-md items-center gap-3 rounded-xl border border-ink/15 bg-ink/[0.04] px-4 py-3.5 shadow-[0_8px_40px_-12px_rgba(0,0,0,0.8)] backdrop-blur-md transition-colors focus-within:border-ink/40">
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden className="shrink-0 text-muted">
            <circle cx="8" cy="8" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <path d="M12.5 12.5L16 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Найти навык или ресурс…"
            aria-label="Найти навык или ресурс"
            className="w-full bg-transparent text-left outline-none placeholder:text-muted"
          />
        </label>
        <p className="relative mt-5 text-sm text-muted">
          Ресурсы из{" "}
          <a
            href="https://learn-anything.xyz"
            className="text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink"
          >
            Learn Anything
          </a>
        </p>
      </header>

      <main className="space-y-6 pb-20">
        <Chart
          years={YEARS.map((y, i) => ({
            year: y.year,
            title: y.title,
            done: fractions[i] === 1,
          }))}
          t={raw === null ? 0 : t}
          percent={raw === null ? 0 : percent}
          completed={raw === null ? 0 : completed}
          total={total}
        />

        {visible.length === 0 && (
          <p className="rounded-2xl border border-ink/10 bg-sheet px-6 py-10 text-center text-muted">
            По запросу «{query}» ничего не найдено. Попробуйте «Python» или
            «трансформеры».
          </p>
        )}

        {visible.map((v) => (
          <YearPanel
            key={v.year.year}
            year={v.year}
            skills={v.skills}
            projects={v.projects}
            done={done}
            fraction={v.fraction}
            onToggle={toggle}
          />
        ))}
      </main>

      <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-ink/10 py-8 text-sm text-muted">
        <p className="max-w-md leading-relaxed">
          Темы:{" "}
          {SOURCE_TOPICS.map((s, i) => (
            <span key={s.url}>
              {i > 0 && ", "}
              <a
                href={s.url}
                className="underline decoration-ink/25 underline-offset-4 hover:text-ink"
              >
                {s.name}
              </a>
            </span>
          ))}
          . Отметки хранятся только в этом браузере.
        </p>
        <button
          type="button"
          onClick={reset}
          className="rounded-full border border-ink/15 px-4 py-2 text-ink transition-colors hover:border-ink/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ultra"
        >
          Сбросить прогресс
        </button>
      </footer>
    </div>
  );
}

function YearPanel({
  year: y,
  skills,
  projects,
  done,
  fraction,
  onToggle,
}: {
  year: Year;
  skills: Milestone[];
  projects: Milestone[];
  done: Record<string, boolean>;
  fraction: number;
  onToggle: (id: string) => void;
}) {
  const list = items(y);
  const count = list.filter((m) => done[m.id]).length;

  return (
    <section
      id={`y${y.year}`}
      className="scroll-mt-6 overflow-hidden rounded-2xl border border-ink/10 bg-sheet"
    >
      <div className="border-b border-ink/10 px-5 py-5 sm:px-7">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="text-xl font-semibold tracking-[-0.03em] sm:text-2xl">
            <span className="tabular-nums">{y.year}</span>
            <span className="ml-3 text-muted">{y.title}</span>
          </h2>
          <span className="shrink-0 text-sm tabular-nums text-muted">
            {count}/{list.length}
          </span>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-muted">{y.focus}</p>
        <div
          className="mt-4 h-1 overflow-hidden rounded-full bg-ink/10"
          role="progressbar"
          aria-label={`Прогресс ${y.year}`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(fraction * 100)}
        >
          <div
            className="h-full rounded-full bg-ultra transition-[width] duration-700"
            style={{ width: `${fraction * 100}%` }}
          />
        </div>
      </div>

      <div className="space-y-5 px-2 py-5 sm:px-4">
        <Group title="Навыки" list={skills} done={done} onToggle={onToggle} />
        <Group title="Проекты" list={projects} done={done} onToggle={onToggle} />
      </div>

      <p className="border-t border-ink/10 bg-ink/[0.03] px-5 py-4 text-sm leading-relaxed sm:px-7">
        <span className="text-muted">К концу года: </span>
        {y.checkpoint}
      </p>
    </section>
  );
}

function Group({
  title,
  list,
  done,
  onToggle,
}: {
  title: string;
  list: Milestone[];
  done: Record<string, boolean>;
  onToggle: (id: string) => void;
}) {
  if (list.length === 0) return null;
  return (
    <div>
      <div className="mb-1 flex items-center gap-3 px-3 text-sm text-muted">
        <h3>{title}</h3>
        <span className="h-px flex-1 bg-ink/10" />
      </div>
      <ul>
        {list.map((m) => {
          const checked = !!done[m.id];
          return (
            <li
              key={m.id}
              className="rounded-xl px-3 py-2.5 transition-colors hover:bg-ink/[0.04] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-ultra"
            >
              <label className="flex cursor-pointer items-start gap-3.5">
                <input
                  type="checkbox"
                  className="peer sr-only"
                  checked={checked}
                  onChange={() => onToggle(m.id)}
                />
                <span className="mt-px grid h-6 w-6 shrink-0 place-items-center rounded-md border border-ink/25 transition-colors peer-checked:border-ultra peer-checked:bg-ultra">
                  {checked && (
                    <svg viewBox="0 0 16 16" width="14" height="14" className="pop" aria-hidden>
                      <path
                        d="M3 8.5l3.2 3L13 4.5"
                        fill="none"
                        stroke="var(--color-paper)"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </span>
                <span
                  className={`leading-snug transition-colors ${
                    checked ? "text-muted line-through decoration-ink/30" : ""
                  }`}
                >
                  {m.text}
                </span>
              </label>
              {m.resource && (
                <a
                  href={m.resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/link ml-[2.375rem] mt-1.5 flex flex-wrap items-center gap-x-2 text-sm text-muted transition-colors hover:text-ink"
                >
                  <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden className="shrink-0">
                    <path
                      d="M6.5 9.5l3-3M7 4.5l.8-.8a3 3 0 014.2 4.2l-.8.8M9 11.5l-.8.8a3 3 0 01-4.2-4.2l.8-.8"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                    />
                  </svg>
                  <span className="font-medium text-ink/85 group-hover/link:underline">
                    {m.resource.title}
                  </span>
                  <span className="min-w-0 max-w-full truncate">
                    {shortUrl(m.resource.url)}
                  </span>
                </a>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
