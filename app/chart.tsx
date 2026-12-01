import { arcAt, BASELINE, CURVE_PATH, H, point, W } from "./curve";

export type ChartYear = {
  year: number;
  title: string;
  done: boolean;
};

type Props = {
  years: ChartYear[];
  /** Позиция прогресса на кривой: 0..1. */
  t: number;
  percent: number;
  completed: number;
  total: number;
};

const EASE = "cubic-bezier(.3,.7,.2,1)";

export function Chart({ years, t, percent, completed, total }: Props) {
  const n = years.length;
  const progress = arcAt(t);

  return (
    <section
      aria-label="График прогресса"
      className="rounded-3xl border border-ink/10 bg-sheet/70 px-5 pb-16 pt-6 backdrop-blur-sm sm:px-10 sm:pt-8"
    >
      <div className="mb-6 flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
        <div>
          <p className="text-6xl font-semibold leading-none tracking-[-0.05em] tabular-nums sm:text-7xl">
            {percent}
            <span className="text-3xl text-muted sm:text-4xl">%</span>
          </p>
          <p className="mt-2 text-sm text-muted">
            выполнено {completed} из {total}
          </p>
        </div>
        <ul className="flex gap-5 text-xs text-muted">
          <li className="flex items-center gap-2">
            <svg width="28" height="6" aria-hidden>
              <line
                x1="2"
                x2="26"
                y1="3"
                y2="3"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray="1 6"
              />
            </svg>
            план
          </li>
          <li className="flex items-center gap-2">
            <svg width="28" height="6" aria-hidden>
              <line
                x1="2"
                x2="26"
                y1="3"
                y2="3"
                stroke="var(--color-ultra)"
                strokeWidth="5"
                strokeLinecap="round"
              />
            </svg>
            пройдено
          </li>
        </ul>
      </div>

      <div
        className="wipe relative w-full"
        style={{ aspectRatio: `${W} / ${H}` }}
      >
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="absolute inset-0 h-full w-full overflow-visible"
          aria-hidden
        >
          <line
            x1={BASELINE.x1}
            x2={BASELINE.x2}
            y1={BASELINE.y}
            y2={BASELINE.y}
            stroke="var(--color-ink)"
            strokeOpacity="0.14"
            strokeWidth="2"
          />
          <path
            d={CURVE_PATH}
            fill="none"
            stroke="var(--color-ink)"
            strokeOpacity="0.4"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray="1 14"
          />
          <path
            d={CURVE_PATH}
            pathLength={1}
            fill="none"
            stroke="var(--color-ultra)"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={`${progress} 2`}
            style={{
              transition: `stroke-dasharray .8s ${EASE}`,
              filter: "drop-shadow(0 0 10px rgba(169,187,255,0.55))",
            }}
          />
          <circle
            r="13"
            fill="var(--color-paper)"
            stroke="var(--color-ultra)"
            strokeWidth="6"
            style={{
              offsetPath: `path("${CURVE_PATH}")`,
              offsetDistance: `${progress * 100}%`,
              transition: `offset-distance .8s ${EASE}`,
            }}
          />
        </svg>

        <div
          className="absolute -translate-y-1/2"
          style={{
            left: `${(point(0).x / W) * 100}%`,
            top: `${(point(0).y / H) * 100}%`,
          }}
        >
          <span className="block h-4 w-4 -translate-x-1/2 rounded-full bg-ink/80" />
          <span className="absolute left-0 top-full mt-3 -translate-x-1/2 whitespace-nowrap text-xs sm:text-sm">
            <span className="block font-semibold">Сейчас</span>
            <span className="block text-muted">Spring Boot</span>
          </span>
        </div>

        {years.map((y, i) => {
          const p = point((i + 1) / n);
          const last = i === n - 1;
          return (
            <a
              key={y.year}
              href={`#y${y.year}`}
              aria-label={`${y.year}: ${y.title}`}
              className="group absolute -translate-x-1/2 -translate-y-1/2 outline-none"
              style={{ left: `${(p.x / W) * 100}%`, top: `${(p.y / H) * 100}%` }}
            >
              <span
                className={`block h-6 w-6 rounded-full border-2 transition-[background-color,transform] group-hover:scale-125 group-focus-visible:ring-4 group-focus-visible:ring-ultra/40 ${
                  y.done
                    ? "border-ultra bg-ultra"
                    : "border-ink/60 bg-paper"
                }`}
              />
              <span
                className={`absolute top-full mt-3 text-xs sm:text-sm ${
                  last
                    ? "right-0 text-right"
                    : "left-1/2 -translate-x-1/2 text-center"
                }`}
              >
                <span className="block font-semibold tabular-nums">{y.year}</span>
                <span className="hidden w-36 text-muted lg:block">{y.title}</span>
              </span>
            </a>
          );
        })}
      </div>
    </section>
  );
}
