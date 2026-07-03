"use client";

import { useRef, useState, type PointerEvent } from "react";
import Placeholder, { tones } from "./Placeholder";
import { ArrowLeft, ArrowRight, ArrowUpRight, Play } from "./icons";

type Stat = { value: string; unit: string; label: string };

type Car = {
  name: string;
  subtitle: string;
  delivery: string;
  href: string;
  bg: string;
  video: string;
  bgPosition?: string;
  tone: string;
  stats: [Stat, Stat, Stat];
};

const CARS: Car[] = [
  {
    name: "Zeekr X8",
    subtitle: "Электрокроссовер для любого бездорожья",
    delivery: "Доставка 4–6 недель",
    href: "/catalog/zeekr-x8",
    bg: "/performance.png",
    video: "https://www.youtube.com/embed/5F_P5_K9R0U",
    bgPosition: "center",
    tone: tones.desert,
    stats: [
      { value: "3.7", unit: "с", label: "Разгон 0–100" },
      { value: "5.5", unit: "млн ₽", label: "Цена от" },
      { value: "1220", unit: "км", label: "Запас хода" },
    ],
  },
  {
    name: "Tank 500",
    subtitle: "Рамный внедорожник с запасом хода как у дизеля",
    delivery: "Доставка 5–7 недель",
    href: "/catalog/tank-500",
    bg: "/cta.png",
    video: "https://www.youtube.com/embed/8w1b88e7Dkw",
    bgPosition: "center 45%",
    tone: tones.field,
    stats: [
      { value: "7.9", unit: "с", label: "Разгон 0–100" },
      { value: "6.9", unit: "млн ₽", label: "Цена от" },
      { value: "1100", unit: "км", label: "Запас хода" },
    ],
  },
  {
    name: "Avatr 11",
    subtitle: "Технологичный кроссовер с дизайном будущего",
    delivery: "Доставка 4–6 недель",
    href: "/catalog/avatr-11",
    bg: "/car/avatr.webp",
    video: "https://www.youtube.com/embed/bN513f_pY8o",
    bgPosition: "center 45%",
    tone: tones.mud,
    stats: [
      { value: "3.9", unit: "с", label: "Разгон 0–100" },
      { value: "5.4", unit: "млн ₽", label: "Цена от" },
      { value: "680", unit: "км", label: "Запас хода" },
    ],
  },
];

export default function Performance() {
  const [index, setIndex] = useState(0);
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  const drag = useRef({ active: false, startX: 0, moved: 0 });
  const [dragX, setDragX] = useState(0);

  const max = CARS.length - 1;
  const clamp = (n: number) => Math.max(0, Math.min(max, n));

  const onDown = (e: PointerEvent) => {
    drag.current = { active: true, startX: e.clientX, moved: 0 };
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
  };
  const onMove = (e: PointerEvent) => {
    if (!drag.current.active) return;
    drag.current.moved = e.clientX - drag.current.startX;
    setDragX(drag.current.moved);
  };
  const onUp = () => {
    if (!drag.current.active) return;
    const dx = drag.current.moved;
    if (dx < -60) setIndex((i) => clamp(i + 1));
    else if (dx > 60) setIndex((i) => clamp(i - 1));
    drag.current.active = false;
    setDragX(0);
  };

  return (
    <section className="relative w-full overflow-hidden bg-night">
      <div className="relative min-h-[760px] w-full md:h-[92vh] md:min-h-[720px]">
        {/* full-bleed backgrounds — crossfade per active car */}
        {CARS.map((c, i) => (
          <Placeholder
            key={c.name}
            label={c.name}
            src={c.bg}
            objectPosition={c.bgPosition}
            tone={c.tone}
            hideLabel
            className="absolute inset-0 transition-opacity duration-[900ms] ease-out"
            style={{ opacity: i === index ? 1 : 0 }}
          />
        ))}

        {/* atmosphere */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(8,6,4,0.3) 0%, rgba(8,6,4,0) 18%, rgba(8,6,4,0) 42%, rgba(8,6,4,0.4) 70%, rgba(11,10,9,0.98) 100%)",
          }}
        />

        {/* -------- bottom slider panel -------- */}
        <div className="absolute inset-x-0 bottom-0">
          <div className="container-x pb-8 pt-6 sm:pb-10">
            {/* header: eyebrow + nav */}
            <div className="flex items-end justify-between gap-6 border-t border-white/15 pt-6">
              <div>
                <p className="eyebrow text-white/55">Производительность</p>
                <p className="mt-2 text-sm font-medium text-white/85 sm:text-base">
                  Электропривод нового поколения
                </p>
              </div>
              <div className="flex items-center gap-4">
                <span className="mono text-[0.72rem] tabular-nums text-white/55">
                  0{index + 1} <span className="text-white/30">/ 0{CARS.length}</span>
                </span>
                <div className="flex gap-2">
                  <button
                    onClick={() => setIndex((i) => clamp(i - 1))}
                    disabled={index === 0}
                    aria-label="Предыдущий автомобиль"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:bg-white hover:text-ink disabled:opacity-25 disabled:hover:bg-transparent disabled:hover:text-white"
                  >
                    <ArrowLeft />
                  </button>
                  <button
                    onClick={() => setIndex((i) => clamp(i + 1))}
                    disabled={index === max}
                    aria-label="Следующий автомобиль"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:bg-white hover:text-ink disabled:opacity-25 disabled:hover:bg-transparent disabled:hover:text-white"
                  >
                    <ArrowRight />
                  </button>
                </div>
              </div>
            </div>

            {/* slider track */}
            <div className="mt-6 overflow-hidden">
              <div
                className="grab flex touch-pan-y select-none"
                style={{
                  transform: `translateX(calc(${-index * 100}% + ${dragX}px))`,
                  transition: drag.current.active
                    ? "none"
                    : "transform 0.7s cubic-bezier(0.22,1,0.36,1)",
                }}
                onPointerDown={onDown}
                onPointerMove={onMove}
                onPointerUp={onUp}
                onPointerCancel={onUp}
              >
                {CARS.map((car) => (
                  <div key={car.name} className="w-full shrink-0">
                    <CarSlide car={car} onPlay={() => setActiveVideo(car.video)} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Video Modal Player */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="relative w-full max-w-4xl aspect-video rounded-xl overflow-hidden bg-black shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveVideo(null)}
              aria-label="Закрыть видео"
              className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/45 hover:bg-black/70 text-white transition-colors border border-white/10"
            >
              ✕
            </button>
            <iframe
              src={`${activeVideo}?autoplay=1`}
              title="Видеообзор"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="h-full w-full border-0"
            />
          </div>
        </div>
      )}
    </section>
  );
}

function CarSlide({ car, onPlay }: { car: Car; onPlay: () => void }) {
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-6 lg:gap-4">
      {/* 1 — video preview */}
      <button
        type="button"
        onClick={onPlay}
        className="group/v relative col-span-2 min-h-[160px] overflow-hidden rounded-xl border border-white/12 lg:col-span-1 text-left w-full cursor-pointer"
      >
        <Placeholder
          label={`Видео · ${car.name}`}
          src={car.bg}
          tone={car.tone}
          hideLabel
          className="absolute inset-0 transition-transform duration-700 group-hover/v:scale-105"
        />
        <div className="absolute inset-0 bg-black/30 transition-colors duration-300 group-hover/v:bg-black/15" />
        <span className="absolute left-3 top-3 rounded-full bg-white/85 px-2.5 py-1 text-[0.58rem] font-medium uppercase tracking-wider text-ink backdrop-blur">
          Видео
        </span>
        <span className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-ink shadow-lg transition-transform duration-300 group-hover/v:scale-110">
          <Play />
        </span>
      </button>

      {/* 2 — model + subtitle + CTA */}
      <div className="col-span-2 flex min-h-[160px] flex-col justify-between rounded-xl border border-white/12 bg-white/[0.06] p-5 backdrop-blur-md">
        <div>
          <h3 className="text-2xl font-bold tracking-tight text-white sm:text-[1.7rem]">
            {car.name}
          </h3>
          <p className="mt-2 text-[0.8rem] leading-relaxed text-white/60">
            {car.subtitle}
          </p>
          <p className="mt-3 inline-flex items-center gap-1.5 text-[0.72rem] font-medium text-white/70">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
            {car.delivery}
          </p>
        </div>
        <a
          href={car.href}
          className="group/cta mt-4 inline-flex items-center gap-2 self-start text-[0.7rem] font-medium uppercase tracking-[0.12em] text-white"
        >
          <span className="border-b border-white/40 pb-0.5 transition-colors group-hover/cta:border-white">
            Подробнее
          </span>
          <ArrowUpRight className="transition-transform duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
        </a>
      </div>

      {/* 3–5 — stat squares */}
      {car.stats.map((s) => (
        <div
          key={s.label}
          className="flex min-h-[120px] flex-col justify-between rounded-xl border border-white/12 bg-white/[0.05] p-4 backdrop-blur-md lg:min-h-[160px]"
        >
          <div className="flex items-baseline font-extrabold leading-none text-white">
            <span className="text-[1.9rem] sm:text-[2.2rem]">{s.value}</span>
            <span className="ml-0.5 text-sm font-semibold text-white/75">
              {s.unit}
            </span>
          </div>
          <p className="mt-3 text-[0.68rem] uppercase tracking-[0.1em] text-white/45">
            {s.label}
          </p>
        </div>
      ))}
    </div>
  );
}
