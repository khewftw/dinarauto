"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
} from "react";
import Placeholder from "./Placeholder";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "./icons";

type Car = {
  slug: string;
  name: string;
  tag: string;
  subtitle: string;
  price: string;
  delivery: string;
  img: string;
};

const CARS: Car[] = [
  {
    slug: "zeekr-x8",
    name: "Zeekr X8",
    tag: "Электро",
    subtitle:
      "Флагманский электрокроссовер на 6 мест с мощным приводом и премиальным салоном для всей семьи.",
    price: "от 5 500 000 ₽",
    delivery: "Доставка 4–6 недель",
    img: "/car/zeekr.webp",
  },
  {
    slug: "li-auto-l9",
    name: "Li Auto L9",
    tag: "Гибрид",
    subtitle:
      "Гибридный внедорожник с запасом хода свыше 1100 км и комфортом бизнес-класса для дальних поездок.",
    price: "от 6 900 000 ₽",
    delivery: "Доставка 4–6 недель",
    img: "/car/li.webp",
  },
  {
    slug: "byd-han",
    name: "BYD Han",
    tag: "Электро",
    subtitle:
      "Элегантный электроседан бизнес-класса с динамикой спорткара и впечатляющим запасом хода каждый день.",
    price: "от 3 500 000 ₽",
    delivery: "Доставка 4–6 недель",
    img: "/car/byd.webp",
  },
  {
    slug: "avatr-11",
    name: "Avatr 11",
    tag: "Электро",
    subtitle:
      "Технологичный электрокроссовер с футуристичным дизайном, мощной отдачей и интерьером премиального уровня.",
    price: "от 5 400 000 ₽",
    delivery: "Доставка 4–6 недель",
    img: "/car/avatr.webp",
  },
  {
    slug: "tank-500",
    name: "Tank 500",
    tag: "Бензин",
    subtitle:
      "Брутальный рамный внедорожник с двигателем V6 для бездорожья и уверенности на любой дороге.",
    price: "от 5 900 000 ₽",
    delivery: "Доставка 5–7 недель",
    img: "/car/tank.webp",
  },
];

const N = CARS.length;
const LOOP = [...CARS, ...CARS, ...CARS];
const GAP = 24;

export default function Gallery() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [vw, setVw] = useState<number>(() =>
    typeof window !== "undefined" ? window.innerWidth : 1280
  );
  const [index, setIndex] = useState(N);
  const [animate, setAnimate] = useState(true);
  const drag = useRef({ active: false, startX: 0, moved: 0 });
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    const measure = () =>
      setVw(viewportRef.current?.clientWidth ?? window.innerWidth);
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  // re-enable transition on the next frame after an instant recenter jump
  useEffect(() => {
    if (!animate) {
      const id = requestAnimationFrame(() => setAnimate(true));
      return () => cancelAnimationFrame(id);
    }
  }, [animate]);

  const card = Math.min(520, Math.max(260, vw * 0.8));
  const step = card + GAP;
  const offset = vw / 2 - card / 2 - index * step + dragX;
  const realIndex = ((index % N) + N) % N;

  const go = (dir: number) => setIndex((i) => i + dir);

  const onTransitionEnd = () => {
    if (index < N) {
      setAnimate(false);
      setIndex((i) => i + N);
    } else if (index >= 2 * N) {
      setAnimate(false);
      setIndex((i) => i - N);
    }
  };

  const onDown = (e: PointerEvent) => {
    drag.current = { active: true, startX: e.clientX, moved: 0 };
    setDragging(true);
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
    if (dx < -50) go(1);
    else if (dx > 50) go(-1);
    drag.current.active = false;
    setDragging(false);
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
              onClick={() => go(-1)}
              aria-label="Назад"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--line)] text-ink transition-colors hover:bg-ink hover:text-white"
            >
              <ArrowLeft />
            </button>
            <button
              onClick={() => go(1)}
              aria-label="Вперёд"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--line)] text-ink transition-colors hover:bg-ink hover:text-white"
            >
              <ArrowRight />
            </button>
          </div>
        </div>
      </div>

      {/* full-bleed centered slider */}
      <div ref={viewportRef} className="mt-8 w-full overflow-hidden">
        <div
          className="grab flex touch-pan-y select-none"
          style={{
            gap: `${GAP}px`,
            transform: `translateX(${offset}px)`,
            transition:
              dragging || !animate
                ? "none"
                : "transform 0.7s cubic-bezier(0.22,1,0.36,1)",
          }}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          onTransitionEnd={onTransitionEnd}
        >
          {LOOP.map((c, i) => {
            const isActive = i === index;
            return (
              <figure
                key={`${c.name}-${i}`}
                className="shrink-0 transition-[opacity,filter,transform] duration-500"
                style={{
                  width: `${card}px`,
                  opacity: isActive ? 1 : 0.5,
                  filter: isActive ? "none" : "blur(1px)",
                  transform: isActive ? "scale(1)" : "scale(0.96)",
                }}
              >
                <CarCard car={c} active={isActive} />
              </figure>
            );
          })}
        </div>
      </div>

      {/* dots */}
      <div className="container-x mt-8 flex justify-center gap-2">
        {CARS.map((c, i) => (
          <button
            key={c.name}
            aria-label={`Перейти к ${c.name}`}
            onClick={() => setIndex(N + i)}
            className="h-1.5 rounded-full transition-all duration-300"
            style={{
              width: realIndex === i ? 28 : 8,
              background: realIndex === i ? "var(--ink)" : "var(--line)",
            }}
          />
        ))}
      </div>
    </section>
  );
}

const maskStyle: CSSProperties = {
  WebkitMaskImage: "linear-gradient(to top, #000 38%, transparent 100%)",
  maskImage: "linear-gradient(to top, #000 38%, transparent 100%)",
};

function CarCard({ car, active }: { car: Car; active: boolean }) {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-night">
      <div className="aspect-[4/3] w-full">
        <Placeholder
          label={car.name}
          src={car.img}
          flat
          className="absolute inset-0 h-full w-full"
        />
      </div>

      <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-white/85 px-3 py-1 text-[0.62rem] font-medium uppercase tracking-wider text-ink backdrop-blur">
        {car.tag}
      </span>

      {/* bottom progressive-blur overlay */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[68%]">
        <div className="absolute inset-0 backdrop-blur-md" style={maskStyle} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
      </div>

      <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6">
        <h3 className="text-2xl font-bold tracking-tight sm:text-[1.9rem]">
          {car.name}
        </h3>
        <p className="mt-2 max-w-[34ch] text-[0.84rem] leading-relaxed text-white/75">
          {car.subtitle}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1.5">
          <span className="text-lg font-bold">{car.price}</span>
          <span className="inline-flex items-center gap-1.5 text-[0.74rem] text-white/65">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
            {car.delivery}
          </span>
        </div>

        <a
          href={`/catalog/${car.slug}`}
          tabIndex={active ? 0 : -1}
          className="group/cta pointer-events-auto mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[0.72rem] font-semibold uppercase tracking-wider text-ink transition-transform duration-300 hover:scale-[1.03]"
        >
          Перейти к товару
          <ArrowUpRight className="transition-transform duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
        </a>
      </div>
    </div>
  );
}
