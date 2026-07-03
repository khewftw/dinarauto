"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import CarCard from "../components/CarCard";
import { ChevronDown } from "../components/icons";
import {
  type Car,
  type Category,
  type Country,
  type BodyType,
  type Status,
  CATEGORIES,
  COUNTRIES,
  BODY_TYPES,
  BRANDS,
  PRICE_BOUNDS,
} from "../lib/cars";

type SortKey =
  | "popular"
  | "price-asc"
  | "price-desc"
  | "year-desc"
  | "power-desc";

const SORTS: { key: SortKey; label: string }[] = [
  { key: "popular", label: "Сначала популярные" },
  { key: "price-asc", label: "Сначала дешёвые" },
  { key: "price-desc", label: "Сначала дорогие" },
  { key: "year-desc", label: "Сначала новые" },
  { key: "power-desc", label: "По мощности" },
];

const STATUSES: Status[] = ["В наличии", "Под заказ", "В пути"];
const PAGE_SIZE = 6;
const STEP = 100_000;

function priceShort(v: number) {
  return (v / 1_000_000).toFixed(1).replace(".", ",") + " млн ₽";
}

/* ---- small chip row ---------------------------------------------- */
function Chips<T extends string>({
  label,
  options,
  active,
  onSelect,
}: {
  label: string;
  options: T[];
  active: T | "Все";
  onSelect: (v: T | "Все") => void;
}) {
  const all = ["Все", ...options] as (T | "Все")[];
  return (
    <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-4">
      <span className="eyebrow shrink-0 text-[var(--muted)] sm:w-24">{label}</span>
      <div className="flex flex-wrap gap-2">
        {all.map((o) => {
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

/* ---- native select with chevron ---------------------------------- */
function Select({
  label,
  value,
  onChange,
  children,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  children: React.ReactNode;
}) {
  return (
    <label className="relative flex items-center">
      <span className="sr-only">{label}</span>
      <select
        aria-label={label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="appearance-none rounded-full border border-[var(--line)] bg-white py-2.5 pl-4 pr-9 text-[0.78rem] font-medium text-ink transition-colors hover:border-ink focus:border-ink focus:outline-none"
      >
        {children}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3.5 text-[var(--muted-2)]" />
    </label>
  );
}

/* ---- dual price range -------------------------------------------- */
function PriceRange({
  value,
  onChange,
}: {
  value: [number, number];
  onChange: (v: [number, number]) => void;
}) {
  const { min, max } = PRICE_BOUNDS;
  const [lo, hi] = value;
  const pct = (v: number) => ((v - min) / (max - min)) * 100;
  return (
    <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-4">
      <span className="eyebrow shrink-0 text-[var(--muted)] sm:w-24">Цена</span>
      <div className="w-full max-w-md">
        <div className="mb-2 flex justify-between text-[0.74rem] font-medium text-[var(--ink-soft)]">
          <span>{priceShort(lo)}</span>
          <span>{priceShort(hi)}</span>
        </div>
        <div className="relative h-5">
          {/* track */}
          <div className="absolute top-1/2 h-0.5 w-full -translate-y-1/2 rounded-full bg-[var(--line)]" />
          <div
            className="absolute top-1/2 h-0.5 -translate-y-1/2 rounded-full bg-[var(--accent)]"
            style={{ left: `${pct(lo)}%`, right: `${100 - pct(hi)}%` }}
          />
          <input
            type="range"
            aria-label="Минимальная цена"
            min={min}
            max={max}
            step={STEP}
            value={lo}
            onChange={(e) =>
              onChange([Math.min(Number(e.target.value), hi - STEP), hi])
            }
            className="range-thumb absolute top-0 h-5 w-full appearance-none bg-transparent"
          />
          <input
            type="range"
            aria-label="Максимальная цена"
            min={min}
            max={max}
            step={STEP}
            value={hi}
            onChange={(e) =>
              onChange([lo, Math.max(Number(e.target.value), lo + STEP)])
            }
            className="range-thumb absolute top-0 h-5 w-full appearance-none bg-transparent"
          />
        </div>
      </div>
    </div>
  );
}

/* ---- skeleton card ----------------------------------------------- */
function SkeletonCard() {
  return (
    <div className="overflow-hidden rounded-2xl border border-[var(--line)] bg-white">
      <div className="aspect-[16/11] w-full animate-pulse bg-[var(--line)]" />
      <div className="space-y-3 p-5">
        <div className="h-3 w-16 animate-pulse rounded bg-[var(--line)]" />
        <div className="h-5 w-2/3 animate-pulse rounded bg-[var(--line)]" />
        <div className="h-3 w-full animate-pulse rounded bg-[var(--line)]" />
        <div className="h-9 w-full animate-pulse rounded bg-[var(--line)]" />
      </div>
    </div>
  );
}

/* ================================================================== */
export default function CatalogView({ cars }: { cars: Car[] }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  // Read initial states from URL params or default
  const initialCategory = (searchParams.get("category") as Category) || "Все";
  const initialCountry = (searchParams.get("country") as Country) || "Все";
  const initialBody = (searchParams.get("body") as BodyType) || "Все";
  const initialBrand = searchParams.get("brand") || "Все";
  const initialStatus = (searchParams.get("status") as Status) || "Все";
  const initialQuery = searchParams.get("q") || "";
  const initialSort = (searchParams.get("sort") as SortKey) || "popular";

  const pMin = searchParams.get("pMin") ? Number(searchParams.get("pMin")) : PRICE_BOUNDS.min;
  const pMax = searchParams.get("pMax") ? Number(searchParams.get("pMax")) : PRICE_BOUNDS.max;

  const [ready, setReady] = useState(false);
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState<Category | "Все">(initialCategory);
  const [country, setCountry] = useState<Country | "Все">(initialCountry);
  const [body, setBody] = useState<BodyType | "Все">(initialBody);
  const [brand, setBrand] = useState<string>(initialBrand);
  const [status, setStatus] = useState<Status | "Все">(initialStatus);
  const [price, setPrice] = useState<[number, number]>([pMin, pMax]);
  const [sort, setSort] = useState<SortKey>(initialSort);
  const [showFilters, setShowFilters] = useState(false);
  const [visible, setVisible] = useState(PAGE_SIZE);

  // brief skeleton on mount (simulates data fetch latency)
  useEffect(() => {
    const id = setTimeout(() => setReady(true), 320);
    return () => clearTimeout(id);
  }, []);

  // Update search query params when filter states change
  useEffect(() => {
    if (!ready) return;

    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (category !== "Все") params.set("category", category);
    if (country !== "Все") params.set("country", country);
    if (body !== "Все") params.set("body", body);
    if (brand !== "Все") params.set("brand", brand);
    if (status !== "Все") params.set("status", status);
    if (sort !== "popular") params.set("sort", sort);
    if (price[0] !== PRICE_BOUNDS.min) params.set("pMin", String(price[0]));
    if (price[1] !== PRICE_BOUNDS.max) params.set("pMax", String(price[1]));

    const queryString = params.toString();
    router.replace(queryString ? `${pathname}?${queryString}` : pathname, { scroll: false });
  }, [query, category, country, body, brand, status, price, sort, pathname, router, ready]);

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = cars.filter((c) => {
      if (q && !`${c.brand} ${c.name}`.toLowerCase().includes(q)) return false;
      if (category !== "Все" && c.category !== category) return false;
      if (country !== "Все" && c.country !== country) return false;
      if (body !== "Все" && c.bodyType !== body) return false;
      if (brand !== "Все" && c.brand !== brand) return false;
      if (status !== "Все" && c.status !== status) return false;
      if (c.basePrice < price[0] || c.basePrice > price[1]) return false;
      return true;
    });
    const sorted = [...filtered];
    sorted.sort((a, b) => {
      switch (sort) {
        case "price-asc":
          return a.basePrice - b.basePrice;
        case "price-desc":
          return b.basePrice - a.basePrice;
        case "year-desc":
          return b.year - a.year || b.popularity - a.popularity;
        case "power-desc":
          return b.powerHp - a.powerHp;
        default:
          return b.popularity - a.popularity;
      }
    });
    return sorted;
  }, [cars, query, category, country, body, brand, status, price, sort]);

  // reset pagination when the filter inputs change (adjust state during
  // render, per React's "you might not need an effect" guidance)
  const filterKey = `${query}|${category}|${country}|${body}|${brand}|${status}|${price[0]}|${price[1]}|${sort}`;
  const [prevKey, setPrevKey] = useState(filterKey);
  if (filterKey !== prevKey) {
    setPrevKey(filterKey);
    setVisible(PAGE_SIZE);
  }

  const activeCount =
    (category !== "Все" ? 1 : 0) +
    (country !== "Все" ? 1 : 0) +
    (body !== "Все" ? 1 : 0) +
    (brand !== "Все" ? 1 : 0) +
    (status !== "Все" ? 1 : 0) +
    (price[0] !== PRICE_BOUNDS.min || price[1] !== PRICE_BOUNDS.max ? 1 : 0);

  const reset = () => {
    setCategory("Все");
    setCountry("Все");
    setBody("Все");
    setBrand("Все");
    setStatus("Все");
    setPrice([PRICE_BOUNDS.min, PRICE_BOUNDS.max]);
    setQuery("");
  };

  return (
    <section className="container-x pb-24 pt-10">
      {/* controls bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Поиск по марке или модели…"
            aria-label="Поиск по каталогу"
            className="w-full rounded-full border border-[var(--line)] bg-white py-3 pl-5 pr-5 text-[0.86rem] text-ink placeholder:text-[var(--muted)] transition-colors focus:border-ink focus:outline-none"
          />
        </div>
        <button
          onClick={() => setShowFilters((v) => !v)}
          aria-expanded={showFilters}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--line)] px-5 py-3 text-[0.74rem] font-semibold uppercase tracking-wider text-ink transition-colors hover:border-ink"
        >
          Фильтры
          {activeCount > 0 && (
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--accent)] px-1.5 text-[0.62rem] font-bold text-white">
              {activeCount}
            </span>
          )}
          <ChevronDown
            className="transition-transform duration-300"
            style={{ transform: showFilters ? "rotate(180deg)" : "none" }}
          />
        </button>
        <Select label="Сортировка" value={sort} onChange={(v) => setSort(v as SortKey)}>
          {SORTS.map((s) => (
            <option key={s.key} value={s.key}>
              {s.label}
            </option>
          ))}
        </Select>
      </div>

      {/* collapsible filters */}
      <div
        className="overflow-hidden transition-[max-height,opacity] duration-500 ease-out"
        style={{ maxHeight: showFilters ? 640 : 0, opacity: showFilters ? 1 : 0 }}
      >
        <div className="mt-5 flex flex-col gap-4 rounded-2xl border border-[var(--line)] bg-[#fafafa] p-5 sm:p-6">
          <Chips label="Тип" options={CATEGORIES} active={category} onSelect={setCategory} />
          <Chips label="Страна" options={COUNTRIES} active={country} onSelect={setCountry} />
          <Chips label="Кузов" options={BODY_TYPES} active={body} onSelect={setBody} />
          <Chips label="Наличие" options={STATUSES} active={status} onSelect={setStatus} />
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-4">
            <span className="eyebrow shrink-0 text-[var(--muted)] sm:w-24">Марка</span>
            <Select label="Марка" value={brand} onChange={setBrand}>
              <option value="Все">Все марки</option>
              {BRANDS.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </Select>
          </div>
          <PriceRange value={price} onChange={setPrice} />
          <div className="flex items-center justify-between border-t border-[var(--line)] pt-4">
            <span className="text-[0.78rem] text-[var(--muted-2)]">
              Найдено: {list.length}
            </span>
            <button
              onClick={reset}
              className="text-[0.72rem] font-semibold uppercase tracking-wider text-[var(--muted-2)] underline-offset-4 transition-colors hover:text-ink hover:underline"
            >
              Сбросить фильтры
            </button>
          </div>
        </div>
      </div>

      {/* result count */}
      <p className="mt-8 text-[0.8rem] text-[var(--muted-2)]">
        {ready ? (
          <>
            Показано <span className="font-semibold text-ink">{Math.min(visible, list.length)}</span> из{" "}
            {list.length} автомобилей
          </>
        ) : (
          "Загружаем каталог…"
        )}
      </p>

      {/* grid / skeletons / empty */}
      {!ready ? (
        <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : list.length === 0 ? (
        <div className="mt-12 flex flex-col items-center gap-4 py-16 text-center">
          <p className="text-base font-semibold text-ink">Ничего не найдено</p>
          <p className="max-w-sm text-sm text-[var(--muted-2)]">
            По выбранным параметрам автомобилей нет. Попробуйте смягчить фильтры.
          </p>
          <button onClick={reset} className="btn-pill btn-pill--dark">
            Сбросить фильтры
          </button>
        </div>
      ) : (
        <>
          <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {list.slice(0, visible).map((c) => (
              <CarCard key={c.slug} car={c} />
            ))}
          </div>
          {visible < list.length && (
            <div className="mt-12 flex justify-center">
              <button
                onClick={() => setVisible((v) => v + PAGE_SIZE)}
                className="btn-pill btn-pill--dark"
              >
                Показать ещё
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
