"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Reveal from "./Reveal";
import Placeholder, { tones } from "./Placeholder";
import { ArrowUpRight } from "./icons";
import { CARS as CATALOG_CARS } from "../lib/cars";

const SLUG_BY_NAME = new Map(CATALOG_CARS.map((c) => [c.name, c.slug]));
const slugFor = (name: string) => SLUG_BY_NAME.get(name) ?? "";

type Category = "Электро" | "Гибрид" | "Бензин";
type Country = "Китай" | "Германия" | "Япония" | "Южная Корея";

type Car = {
  name: string;
  brand: string;
  category: Category;
  country: Country;
  spec: string;
  detail: string;
  price: string;
  delivery: string;
  img?: string;
  tone?: string;
};

const CARS: Car[] = [
  { name: "Zeekr X8", brand: "Zeekr", category: "Электро", country: "Китай", spec: "Запас хода 705 км", detail: "416 л.с. · 6 мест · премиум", price: "от 5 500 000 ₽", delivery: "Доставка 4–6 недель", img: "/car/zeekr.webp" },
  { name: "Xiaomi SU7", brand: "Xiaomi", category: "Электро", country: "Китай", spec: "Запас хода 700 км", detail: "673 л.с. · 0–100 за 2.8 с", price: "от 4 800 000 ₽", delivery: "Доставка 5–7 недель", img: "/car/xiaomi.webp" },
  { name: "Li Auto L9", brand: "Li Auto", category: "Гибрид", country: "Китай", spec: "6 мест · 1100 км", detail: "Гибрид · полный привод", price: "от 6 900 000 ₽", delivery: "Доставка 4–6 недель", img: "/car/li.webp" },
  { name: "BYD Han", brand: "BYD", category: "Электро", country: "Китай", spec: "Запас хода 605 км", detail: "517 л.с. · бизнес-седан", price: "от 3 500 000 ₽", delivery: "Доставка 4–6 недель", img: "/car/byd.webp" },
  { name: "Avatr 11", brand: "Avatr", category: "Электро", country: "Китай", spec: "Запас хода 555 км", detail: "578 л.с. · кроссовер", price: "от 5 400 000 ₽", delivery: "Доставка 4–6 недель", img: "/car/avatr.webp" },
  { name: "Tank 500", brand: "Tank", category: "Бензин", country: "Китай", spec: "3.0T V6 · 7 мест", detail: "354 л.с. · рамный внедорожник", price: "от 5 900 000 ₽", delivery: "Доставка 5–7 недель", img: "/car/tank.webp" },
  { name: "Mercedes-Benz GLE", brand: "Mercedes-Benz", category: "Бензин", country: "Германия", spec: "3.0T · полный привод", detail: "381 л.с. · премиум-кроссовер", price: "от 8 900 000 ₽", delivery: "Доставка 6–9 недель", tone: tones.silver },
  { name: "BMW X5", brand: "BMW", category: "Бензин", country: "Германия", spec: "3.0T · xDrive", detail: "340 л.с. · спорт-внедорожник", price: "от 8 200 000 ₽", delivery: "Доставка 6–9 недель", tone: tones.silver },
  { name: "Porsche Macan", brand: "Porsche", category: "Бензин", country: "Германия", spec: "2.9T V6 · Sport", detail: "440 л.с. · купе-кроссовер", price: "от 9 500 000 ₽", delivery: "Доставка 7–10 недель", tone: tones.silver },
  { name: "Toyota Land Cruiser", brand: "Toyota", category: "Бензин", country: "Япония", spec: "3.5T V6 · 8 мест", detail: "415 л.с. · рамный внедорожник", price: "от 9 900 000 ₽", delivery: "Доставка 6–8 недель", tone: tones.olive },
  { name: "Lexus LM", brand: "Lexus", category: "Гибрид", country: "Япония", spec: "Гибрид · 4 места", detail: "250 л.с. · VIP-минивэн", price: "от 14 500 000 ₽", delivery: "Доставка 7–10 недель", tone: tones.interior },
  { name: "Kia EV9", brand: "Kia", category: "Электро", country: "Южная Корея", spec: "Запас хода 540 км", detail: "384 л.с. · 7 мест", price: "от 6 400 000 ₽", delivery: "Доставка 6–8 недель", tone: tones.field },
];

const TYPES: ("Все" | Category)[] = ["Все", "Электро", "Гибрид", "Бензин"];
const COUNTRIES: ("Все" | Country)[] = ["Все", "Китай", "Германия", "Япония", "Южная Корея"];
const BRANDS = ["Все", ...Array.from(new Set(CARS.map((c) => c.brand)))];

type ChipValue = string;

function FilterRow({
  label,
  options,
  active,
  onSelect,
}: {
  label: string;
  options: ChipValue[];
  active: ChipValue;
  onSelect: (v: ChipValue) => void;
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
      <span className="eyebrow shrink-0 text-[var(--muted)] sm:w-20">{label}</span>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => {
          const on = o === active;
          return (
            <button
              key={o}
              onClick={() => onSelect(o)}
              className="rounded-full border px-3.5 py-1.5 text-[0.7rem] font-medium uppercase tracking-wider transition-colors duration-300"
              style={{
                background: on ? "var(--ink)" : "transparent",
                color: on ? "#fff" : "var(--ink)",
                borderColor: on ? "var(--ink)" : "var(--line)",
              }}
            >
              {o}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function Catalog() {
  const [type, setType] = useState<ChipValue>("Все");
  const [country, setCountry] = useState<ChipValue>("Все");
  const [brand, setBrand] = useState<ChipValue>("Все");

  const list = useMemo(
    () =>
      CARS.filter(
        (c) =>
          (type === "Все" || c.category === type) &&
          (country === "Все" || c.country === country) &&
          (brand === "Все" || c.brand === brand)
      ),
    [type, country, brand]
  );

  const visible = useMemo(() => list.slice(0, 6), [list]);
  const hasMore = list.length > 6;

  return (
    <section id="catalog" className="bg-paper py-20 sm:py-28">
      <div className="container-x">
        {/* heading row */}
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <p className="eyebrow text-[var(--muted-2)]">Каталог</p>
            <h2 className="h-display mt-3 max-w-xl text-4xl text-ink sm:text-5xl">
              Автомобили из Китая, Европы и Азии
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
        <div className="mt-10 flex flex-col gap-4 border-y border-[var(--line)] py-6">
          <FilterRow label="Тип" options={TYPES} active={type} onSelect={setType} />
          <FilterRow
            label="Страна"
            options={COUNTRIES}
            active={country}
            onSelect={setCountry}
          />
          <FilterRow label="Марка" options={BRANDS} active={brand} onSelect={setBrand} />
        </div>

        {/* grid */}
        {list.length === 0 ? (
          <p className="mt-12 text-center text-sm text-[var(--muted-2)]">
            По выбранным фильтрам автомобилей не найдено. Попробуйте изменить параметры.
          </p>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((c, idx) => (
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
                      tone={c.tone}
                      flat={!!c.img}
                      className="aspect-[16/11] w-full"
                    />
                  </div>
                  <span className="absolute left-4 top-4 rounded-full bg-white/85 px-3 py-1 text-[0.6rem] font-semibold uppercase tracking-wider text-ink backdrop-blur">
                    {c.category}
                  </span>
                  <span className="absolute right-4 top-4 rounded-full bg-black/55 px-3 py-1 text-[0.58rem] font-medium uppercase tracking-wider text-white backdrop-blur">
                    {c.country}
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
                    <Link
                      href={`/catalog/${slugFor(c.name)}`}
                      aria-label={`Подробнее о ${c.name}`}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--line)] text-ink transition-colors duration-300 group-hover:bg-ink group-hover:text-white"
                    >
                      <ArrowUpRight />
                    </Link>
                  </div>

                  <p className="mt-3 text-[0.82rem] font-medium text-[var(--ink-soft)]">
                    {c.spec}
                  </p>
                  <p className="mt-1 text-[0.78rem] text-[var(--muted-2)]">{c.detail}</p>

                  <p className="mt-3 inline-flex items-center gap-1.5 text-[0.72rem] font-medium text-[var(--muted-2)]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                    {c.delivery}
                  </p>

                  <div className="mt-5 flex items-end justify-between border-t border-[var(--line)] pt-4">
                    <span className="text-base font-bold text-ink">{c.price}</span>
                    <Link
                      href={`/catalog/${slugFor(c.name)}`}
                      className="text-[0.72rem] font-semibold uppercase tracking-wider text-[var(--muted-2)] transition-colors hover:text-ink"
                    >
                      Подробнее
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        )}

        {/* footer cta */}
        {hasMore && (
          <p className="mt-8 text-center text-[0.78rem] text-[var(--muted-2)]">
            Показано 6 из {list.length} автомобилей
          </p>
        )}
        <div className="mt-12 flex justify-center">
          <Link href="/catalog" className="btn-pill btn-pill--dark">
            Смотреть весь каталог
            <ArrowUpRight className="btn-arrow" />
          </Link>
        </div>
      </div>
    </section>
  );
}
