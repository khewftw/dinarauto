"use client";

import { useRef, useState, type PointerEvent } from "react";
import Placeholder from "./Placeholder";
import { ArrowLeft, ArrowRight } from "./icons";

const CARS = [
  { name: "Zeekr X8", tag: "Электро", img: "/car/zeekr.webp" },
  { name: "Li Auto L9", tag: "Гибрид", img: "/car/li.webp" },
  { name: "BYD Han", tag: "Электро", img: "/car/byd.webp" },
  { name: "Avatr 11", tag: "Электро", img: "/car/avatr.webp" },
  { name: "Tank 500", tag: "Бензин", img: "/car/tank.webp" },
];

export default function Gallery() {
  const [index, setIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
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
    const dx = e.clientX - drag.current.startX;
    drag.current.moved = dx;
    setDragX(dx);
  };
  const onUp = () => {
    if (!drag.current.active) return;
    const dx = drag.current.moved;
    const threshold = 60;
    if (dx < -threshold) setIndex((i) => clamp(i + 1));
    else if (dx > threshold) setIndex((i) => clamp(i - 1));
    drag.current.active = false;
    setDragX(0);
  };

  return (
    <section className="bg-paper pb-20 sm:pb-28">
      <div className="container-x">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="eyebrow text-[var(--muted-2)]">Витрина</p>
            <h2 className="h-display mt-3 text-3xl text-ink sm:text-4xl">
              Популярные модели
            </h2>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setIndex((i) => clamp(i - 1))}
              disabled={index === 0}
              aria-label="Назад"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--line)] text-ink transition-colors hover:bg-ink hover:text-white disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-ink"
            >
              <ArrowLeft />
            </button>
            <button
              onClick={() => setIndex((i) => clamp(i + 1))}
              disabled={index === max}
              aria-label="Вперёд"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--line)] text-ink transition-colors hover:bg-ink hover:text-white disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-ink"
            >
              <ArrowRight />
            </button>
          </div>
        </div>
      </div>

      <div className="mt-8 overflow-hidden">
        <div
          ref={trackRef}
          className="grab flex touch-pan-y select-none gap-4 sm:gap-6"
          style={{
            paddingInline: "max(20px, calc((100vw - var(--container)) / 2 + 64px))",
            transform: `translateX(calc(${-index} * (var(--card) + var(--gap)) + ${dragX}px))`,
            transition: drag.current.active ? "none" : "transform 0.7s cubic-bezier(0.22,1,0.36,1)",
            ["--card" as string]: "clamp(280px, 46vw, 560px)",
            ["--gap" as string]: "24px",
          }}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          onPointerLeave={onUp}
        >
          {CARS.map((c, idx) => (
            <figure
              key={c.name}
              className="shrink-0 transition-opacity duration-500"
              style={{
                width: "var(--card)",
                opacity: idx === index ? 1 : 0.55,
              }}
            >
              <div className="relative">
                <Placeholder
                  label={c.name}
                  src={c.img}
                  flat
                  rounded
                  className="aspect-[4/3] w-full"
                />
                <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-white/85 px-3 py-1 text-[0.62rem] font-medium uppercase tracking-wider text-ink backdrop-blur">
                  {c.tag}
                </span>
              </div>
              <figcaption className="mt-4 flex items-center justify-between">
                <span className="text-sm font-semibold text-ink">{c.name}</span>
                <span className="mono text-[0.7rem] text-[var(--muted)]">
                  0{idx + 1} / 0{CARS.length}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
