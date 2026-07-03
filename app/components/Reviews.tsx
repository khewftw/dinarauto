"use client";

import { useRef, useState, type PointerEvent } from "react";
import Reveal from "./Reveal";
import Placeholder, { tones } from "./Placeholder";
import { ArrowLeft, ArrowRight, ArrowUpRight, Play, Star } from "./icons";

const REVIEWS = [
  {
    name: "Алексей М.",
    car: "Zeekr X8",
    slug: "zeekr-x8",
    rating: 5.0,
    quote: "Заказали Zeekr — приехал за 6 недель, всё прозрачно по цене и срокам.",
    thumb: "/3.jpeg",
    tone: tones.mud,
    avatar: "linear-gradient(135deg,#8a6a44,#3e2f1f)",
    video: "https://www.youtube.com/embed/5F_P5_K9R0U",
  },
  {
    name: "Дмитрий К.",
    car: "Li Auto L9",
    slug: "li-auto-l9",
    rating: 5.0,
    quote: "Полное сопровождение от подбора до постановки на учёт. Рекомендую.",
    thumb: "/1.png",
    tone: tones.dustBrown,
    avatar: "linear-gradient(135deg,#46523c,#2b2620)",
    video: "https://www.youtube.com/embed/dQw4w9WgXcQ",
  },
  {
    name: "Сергей В.",
    car: "BYD Han",
    slug: "byd-han",
    rating: 4.9,
    quote: "Детальный фотоотчёт на каждом этапе — чувствуешь контроль процесса.",
    thumb: "/2.png",
    tone: tones.olive,
    avatar: "linear-gradient(135deg,#5e5a3a,#241d12)",
    video: "https://www.youtube.com/embed/dQw4w9WgXcQ",
  },
  {
    name: "Игорь П.",
    car: "Avatr 11",
    slug: "avatr-11",
    rating: 5.0,
    quote: "Помогли с выбором и растаможкой. Машина уже на учёте — всё чётко.",
    thumb: "/performance.png",
    tone: tones.field,
    avatar: "linear-gradient(135deg,#6f5538,#241a11)",
    video: "https://www.youtube.com/embed/bN513f_pY8o",
  },
];

export default function Reviews() {
  const [index, setIndex] = useState(0);
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  const drag = useRef({ active: false, startX: 0, moved: 0 });
  const [dragX, setDragX] = useState(0);

  const max = REVIEWS.length - 1;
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
    <section id="reviews" className="bg-paper pb-20 sm:pb-28">
      <div className="container-x">
        <div className="flex items-end justify-between gap-6">
          <Reveal>
            <p className="eyebrow text-[var(--muted-2)]">Отзывы</p>
            <h2 className="h-display mt-3 max-w-xl text-3xl text-ink sm:text-4xl lg:text-[2.6rem]">
              Реальные истории
              <br className="hidden sm:block" />
              наших клиентов
            </h2>
          </Reveal>
          <Reveal delay={80} className="hidden sm:block">
            <p className="max-w-xs text-[0.86rem] leading-relaxed text-[var(--muted-2)]">
              Видеоотзывы о покупке и доставке автомобилей из Китая под ключ.
            </p>
          </Reveal>
        </div>

        <div className="mt-8 flex items-center justify-end gap-2 sm:hidden">
          <button
            onClick={() => setIndex((i) => clamp(i - 1))}
            disabled={index === 0}
            aria-label="Назад"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--line)] text-ink transition-colors hover:bg-ink hover:text-white disabled:opacity-30"
          >
            <ArrowLeft />
          </button>
          <button
            onClick={() => setIndex((i) => clamp(i + 1))}
            disabled={index === max}
            aria-label="Вперёд"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--line)] text-ink transition-colors hover:bg-ink hover:text-white disabled:opacity-30"
          >
            <ArrowRight />
          </button>
        </div>
      </div>

      {/* desktop grid */}
      <div className="container-x mt-10 hidden sm:block">
        <div className="mx-auto grid max-w-[900px] grid-cols-2 gap-5 sm:gap-6 lg:max-w-none lg:grid-cols-4">
          {REVIEWS.map((r, idx) => (
            <Reveal key={r.name} delay={idx * 80} className="h-full">
              <ReviewCard review={r} onPlay={() => setActiveVideo(r.video)} />
            </Reveal>
          ))}
        </div>
      </div>

      {/* mobile carousel */}
      <div className="mt-8 overflow-hidden sm:hidden">
        <div
          className="grab flex touch-pan-y select-none"
          style={{
            paddingInline: "clamp(20px, 5vw, 64px)",
            transform: `translateX(calc(${-index} * (100vw - 40px) + ${dragX}px))`,
            transition: drag.current.active
              ? "none"
              : "transform 0.7s cubic-bezier(0.22,1,0.36,1)",
          }}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
        >
          {REVIEWS.map((r) => (
            <div
              key={r.name}
              className="shrink-0 pr-4"
              style={{ width: "calc(100vw - 40px)" }}
            >
              <ReviewCard review={r} onPlay={() => setActiveVideo(r.video)} />
            </div>
          ))}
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
              title="Видеоотзыв"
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

type Review = (typeof REVIEWS)[number];

function ReviewCard({ review, onPlay }: { review: Review; onPlay: () => void }) {
  const initial = review.name.trim().charAt(0).toUpperCase();
  return (
    <article className="group w-full">
      {/* vertical clip */}
      <div className="relative aspect-[9/16] overflow-hidden rounded-lg bg-night">
        <Placeholder
          label={`Видео · ${review.name}`}
          src={review.thumb}
          tone={review.tone}
          hideLabel
          className="absolute inset-0 transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-black/25 transition-colors duration-300 group-hover:bg-black/15"
          aria-hidden
        />
        <button
          type="button"
          onClick={onPlay}
          aria-label={`Смотреть отзыв · ${review.name}`}
          className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-ink shadow-lg transition-transform duration-300 hover:scale-110 cursor-pointer"
        >
          <Play />
        </button>
        <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-white/85 px-3 py-1 text-[0.62rem] font-medium uppercase tracking-wider text-ink backdrop-blur">
          Видео
        </span>
        {/* car model + details button on the clip */}
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-black/80 via-black/25 to-transparent p-3.5">
          <p className="text-sm font-semibold text-white">{review.car}</p>
          <a
            href={`/catalog/${review.slug}`}
            className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white/90 px-3 py-1.5 text-[0.6rem] font-semibold uppercase tracking-wider text-ink transition-colors hover:bg-white"
          >
            Подробнее
            <ArrowUpRight width={12} height={12} />
          </a>
        </div>
      </div>

      {/* profile row */}
      <div className="mt-4 flex items-center gap-3">
        <span
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white"
          style={{ background: review.avatar }}
          aria-hidden
        >
          {initial}
        </span>
        <p className="min-w-0 flex-1 truncate text-sm font-semibold text-ink">
          {review.name}
        </p>
        <div className="flex shrink-0 items-center gap-1.5">
          <span className="flex items-center gap-0.5 text-[#f5b301]">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} width={13} height={13} />
            ))}
          </span>
          <span className="text-[0.78rem] font-semibold text-ink">
            {review.rating.toFixed(1)}
          </span>
        </div>
      </div>

      <p className="mt-3 text-[0.84rem] leading-relaxed text-[var(--muted-2)]">
        {review.quote}
      </p>
    </article>
  );
}
