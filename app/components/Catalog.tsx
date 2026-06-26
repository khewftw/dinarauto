"use client";

import { useMemo, useState } from "react";
import Reveal from "./Reveal";
import Placeholder from "./Placeholder";
import { ArrowUpRight } from "./icons";

type Category = "Электро" | "Гибрид" | "Бензин";

type Car = {
  name: string;
  brand: string;
  category: Category;
  spec: string;
  detail: string;
  price: string;
  img: string;
};

const CARS: Car[] = [
  { name: "Zeekr X8", brand: "Zeekr", category: "Электро", spec: "Запас хода 705 км", detail: "416 л.с. · 6 мест · премиум", price: "от 5 500 000 ₽", img: "/car/zeekr.webp" },
  { name: "Xiaomi SU7", brand: "Xiaomi", category: "Электро", spec: "Запас хода 700 км", detail: "673 л.с. · 0–100 за 2.8 с", price: "от 4 800 000 ₽", img: "/car/xiaomi.webp" },
  { name: "Li Auto L9", brand: "Li Auto", category: "Гибрид", spec: "6 мест · 1100 км", detail: "Гибрид · полный привод", price: "от 6 900 000 ₽", img: "/car/li.webp" },
  { name: "BYD Han", brand: "BYD", category: "Электро", spec: "Запас хода 605 км", detail: "517 л.с. · бизнес-седан", price: "от 3 500 000 ₽", img: "/car/byd.webp" },
  { name: "Avatr 11", brand: "Avatr", category: "Электро", spec: "Запас хода 555 км", detail: "578 л.с. · кроссовер", price: "от 5 400 000 ₽", img: "/car/avatr.webp" },
  { name: "Tank 500", brand: "Tank", category: "Бензин", spec: "3.0T V6 · 7 мест", detail: "354 л.с. · рамный внедорожник", price: "от 5 900 000 ₽", img: "/car/tank.webp" },
];

const FILTERS: ("Все" | Category)[] = ["Все", "Электро", "Гибрид", "Бензин"];

export default function Catalog() {
  const [active, setActive] = useState<(typeof FILTERS)[number]>("Все");

  const list = useMemo(
    () => (active === "Все" ? CARS : CARS.filter((c) => c.category === active)),
    [active]
  );

  return (
    <section id="catalog" className="bg-paper py-20 sm:py-28">
      <div className="container-x">
        {/* heading row */}
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <p className="eyebrow text-[var(--muted-2)]">Каталог</p>
            <h2 className="h-display mt-3 max-w-xl text-4xl text-ink sm:text-5xl">
              Автомобили из Китая в наличии и под заказ
            </h2>
          </Reveal>
          <Reveal delay={80}>
            <p className="max-w-xs text-[0.86rem] leading-relaxed text-[var(--muted-2)]">
              Цены указаны «под ключ» с учётом доставки, таможни и оформления.
              Поможем подобрать модель под ваш бюджет.
            </p>
          </Reveal>
        </div>

        {/* filters */}
        <div className="mt-10 flex flex-wrap gap-2.5">
          {FILTERS.map((f) => {
            const on = f === active;
            return (
              <button
                key={f}
                onClick={() => setActive(f)}
                className="rounded-full border px-4 py-2 text-[0.72rem] font-medium uppercase tracking-wider transition-colors duration-300"
                style={{
                  background: on ? "var(--ink)" : "transparent",
                  color: on ? "#fff" : "var(--ink)",
                  borderColor: on ? "var(--ink)" : "var(--line)",
                }}
              >
                {f}
              </button>
            );
          })}
        </div>

        {/* grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((c, idx) => (
            <Reveal
              as="article"
              key={c.name}
              delay={(idx % 3) * 70}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--line)] bg-white transition-shadow duration-500 hover:shadow-[0_24px_60px_-30px_rgba(0,0,0,0.4)]"
            >
              {/* image */}
              <div className="relative overflow-hidden">
                <div className="transition-transform duration-700 ease-out group-hover:scale-[1.04]">
                  <Placeholder
                    label={c.name}
                    src={c.img}
                    flat
                    className="aspect-[16/11] w-full"
                  />
                </div>
                <span className="absolute left-4 top-4 rounded-full bg-white/85 px-3 py-1 text-[0.6rem] font-semibold uppercase tracking-wider text-ink backdrop-blur">
                  {c.category}
                </span>
              </div>

              {/* body */}
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="eyebrow text-[var(--muted)]">{c.brand}</p>
                    <h3 className="mt-1.5 text-lg font-bold tracking-tight text-ink">
                      {c.name}
                    </h3>
                  </div>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--line)] text-ink transition-colors duration-300 group-hover:bg-ink group-hover:text-white">
                    <ArrowUpRight />
                  </span>
                </div>

                <p className="mt-3 text-[0.82rem] font-medium text-[var(--ink-soft)]">
                  {c.spec}
                </p>
                <p className="mt-1 text-[0.78rem] text-[var(--muted-2)]">{c.detail}</p>

                <div className="mt-5 flex items-end justify-between border-t border-[var(--line)] pt-4">
                  <span className="text-base font-bold text-ink">{c.price}</span>
                  <a
                    href="#contact"
                    className="text-[0.72rem] font-semibold uppercase tracking-wider text-[var(--muted-2)] transition-colors hover:text-ink"
                  >
                    Подробнее
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* footer cta */}
        <div className="mt-12 flex justify-center">
          <a href="#contact" className="btn-pill btn-pill--dark">
            Смотреть весь каталог
            <ArrowUpRight className="btn-arrow" />
          </a>
        </div>
      </div>
    </section>
  );
}
