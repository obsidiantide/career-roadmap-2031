"use client";

import { useSyncExternalStore } from "react";
import { Chart } from "./chart";
import { YEARS, type Milestone, type Year } from "./roadmap-data";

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

function notify() {
  listeners.forEach((cb) => cb());
}

const items = (y: Year) => [...y.skills, ...y.projects];

export function Roadmap() {
  const raw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const done = parse(raw);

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

  return (
    <main className="mx-auto w-full max-w-6xl px-5 pb-24 pt-14 sm:px-8 sm:pt-20">
      <header className="mb-12 sm:mb-16">
        <h1 className="max-w-4xl font-display text-[clamp(2.1rem,5.4vw,4.4rem)] font-extrabold leading-[1.08] tracking-[-0.02em]">
          Из Spring Boot в <span className="whitespace-nowrap">ML-инженеры</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
          Пять лет, {total} шагов: от преподавания Full Stack к должности Senior
          ML-инженера к концу 2031 года. Каждый выполненный пункт продвигает
          кривую вперёд.
        </p>
      </header>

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

      <div className="mt-8 divide-y divide-ink/10">
        {YEARS.map((y, i) => (
          <YearSection
            key={y.year}
            year={y}
            done={done}
            fraction={fractions[i]}
            onToggle={toggle}
          />
        ))}
      </div>

      <footer className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-ink/10 pt-8 text-sm text-muted">
        <p className="max-w-md">
          Отметки хранятся только в этом браузере. План редактируется в файле{" "}
          <code className="font-mono text-ink">app/roadmap-data.ts</code>.
        </p>
        <div className="flex items-center gap-5">
          <a
            href="https://github.com/obsidiantide/career-roadmap-2031"
            className="underline decoration-ink/30 underline-offset-4 hover:text-ink hover:decoration-ultra"
          >
            Код на GitHub
          </a>
          <button
            type="button"
            onClick={reset}
            className="rounded-full border border-ink/20 px-4 py-2 text-ink transition-colors hover:border-ultra hover:text-ultra focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ultra"
          >
            Сбросить прогресс
          </button>
        </div>
      </footer>
    </main>
  );
}

function YearSection({
  year: y,
  done,
  fraction,
  onToggle,
}: {
  year: Year;
  done: Record<string, boolean>;
  fraction: number;
  onToggle: (id: string) => void;
}) {
  const list = items(y);
  const count = list.filter((m) => done[m.id]).length;

  return (
    <section
      id={`y${y.year}`}
      className="grid scroll-mt-6 gap-8 py-14 lg:grid-cols-[5fr_7fr] lg:gap-16"
    >
      <div className="lg:sticky lg:top-10 lg:self-start">
        <h2>
          <span className="block font-display text-[clamp(3.2rem,7vw,5.5rem)] font-black leading-none tracking-tight">
            {y.year}
          </span>
          <span className="mt-3 block font-display text-xl font-bold leading-snug sm:text-2xl">
            {y.title}
          </span>
        </h2>
        <p className="mt-3 max-w-sm leading-relaxed text-muted">{y.focus}</p>
        <div className="mt-5 flex max-w-sm items-center gap-4">
          <div
            className="h-2 flex-1 overflow-hidden rounded-full bg-ink/10"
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
          {fraction === 1 ? (
            <span className="rounded-full bg-marker px-3 py-1 text-xs font-semibold">
              Готово
            </span>
          ) : (
            <span className="font-mono text-xs text-muted">
              {count}/{list.length}
            </span>
          )}
        </div>
      </div>

      <div className="space-y-8">
        <Group title="Навыки" list={y.skills} done={done} onToggle={onToggle} />
        <Group title="Проекты" list={y.projects} done={done} onToggle={onToggle} />
        <p className="rounded-[22px] bg-marker px-6 py-5 leading-relaxed">
          <strong className="font-semibold">К концу года:</strong> {y.checkpoint}
        </p>
      </div>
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
  return (
    <div>
      <h3 className="mb-3 text-sm font-semibold text-muted">{title}</h3>
      <ul className="space-y-2.5">
        {list.map((m) => {
          const checked = !!done[m.id];
          return (
            <li key={m.id}>
              <label className="flex cursor-pointer items-start gap-4 rounded-[14px] border border-ink/10 bg-sheet px-4 py-3.5 transition-colors hover:border-ultra/50 has-[:checked]:border-transparent has-[:checked]:bg-ultra/[0.07] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ultra">
                <input
                  type="checkbox"
                  className="peer sr-only"
                  checked={checked}
                  onChange={() => onToggle(m.id)}
                />
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-lg border-2 border-ink/30 bg-sheet transition-colors peer-checked:border-ink peer-checked:bg-marker">
                  {checked && (
                    <svg
                      viewBox="0 0 16 16"
                      width="14"
                      height="14"
                      className="pop"
                      aria-hidden
                    >
                      <path
                        d="M3 8.5l3.2 3L13 4.5"
                        fill="none"
                        stroke="var(--color-ink)"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </span>
                <span className="leading-snug transition-colors peer-checked:text-muted peer-checked:line-through peer-checked:decoration-ink/30">
                  {m.text}
                </span>
              </label>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
