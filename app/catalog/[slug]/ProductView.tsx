"use client";

import {
  type FormEvent,
  useEffect,
  useMemo,
  useState,
} from "react";
import Link from "next/link";
import Placeholder from "../../components/Placeholder";
import Reveal from "../../components/Reveal";
import CarCard from "../../components/CarCard";
import Breadcrumbs from "../../components/Breadcrumbs";
import {
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  MarkRing,
  MarkHex,
  MarkAperture,
  MarkChevrons,
  Star,
  Phone,
} from "../../components/icons";
import {
  type Car,
  type GalleryItem,
  type SpecOverrides,
  formatPrice,
} from "../../lib/cars";

const STATUS_STYLE: Record<string, string> = {
  "В наличии": "#37b24d",
  "В пути": "#e8772e",
  "Под заказ": "#868e96",
};

const getColorFilter = (colorName: string): string => {
  switch (colorName) {
    case "Чёрный обсидиан":
    case "Чёрный оникс":
      return "brightness(0.3) contrast(1.1) grayscale(0.5)";
    case "Серый графит":
    case "Серебристый металлик":
      return "grayscale(1) brightness(0.8)";
    case "Синий ультрамарин":
    case "Тёмно-синий":
      return "hue-rotate(200deg) saturate(1.4) brightness(0.8)";
    case "Зелёный изумруд":
      return "hue-rotate(110deg) saturate(0.7) brightness(0.6)";
    default:
      return "none";
  }
};

const BENEFITS = [
  { icon: MarkRing, title: "Гарантия", text: "Официальная гарантия и сервисная поддержка" },
  { icon: MarkHex, title: "Кредит", text: "Автокредит от банков-партнёров за 1 день" },
  { icon: MarkAperture, title: "Лизинг", text: "Лизинг для физлиц и компаний" },
  { icon: MarkChevrons, title: "Trade-in", text: "Зачтём ваш автомобиль в стоимость" },
  { icon: ArrowRight, title: "Доставка", text: "Доставим в любой город России" },
  { icon: Star, title: "Учёт", text: "Постановка на учёт и оформление под ключ" },
];

const accel = (v: number) => v.toString().replace(".", ",");

export default function ProductView({
  car,
  gallery,
  similar,
  basePriceLabel,
}: {
  car: Car;
  gallery: GalleryItem[];
  similar: Car[];
  basePriceLabel: string;
}) {
  const [colorIdx, setColorIdx] = useState(0);
  const [trimIdx, setTrimIdx] = useState(0);
  const [opts, setOpts] = useState<boolean[]>(() => car.options.map(() => false));
  const [shot, setShot] = useState(0);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [zoom, setZoom] = useState(false);
  const [sent, setSent] = useState(false);
  const [showSticky, setShowSticky] = useState(false);

  const color = car.colors[colorIdx];
  const trim = car.trims[trimIdx];
  const selectedOpts = car.options.filter((_, i) => opts[i]);

  const optsTotal = selectedOpts.reduce((s, o) => s + o.price, 0);
  const total = car.basePrice + color.price + trim.price + optsTotal;

  const eff = useMemo(() => {
    let powerHp = car.powerHp;
    let acceleration = car.acceleration;
    let rangeKm = car.rangeKm;
    let topSpeed = car.topSpeed;
    const apply = (o?: SpecOverrides) => {
      if (!o) return;
      if (o.powerHp != null) powerHp = o.powerHp;
      if (o.acceleration != null) acceleration = o.acceleration;
      if (o.rangeKm != null) rangeKm = o.rangeKm;
      if (o.topSpeed != null) topSpeed = o.topSpeed;
    };
    apply(trim.specOverrides);
    selectedOpts.forEach((o) => apply(o.specOverrides));
    return { powerHp, acceleration, rangeKm, topSpeed };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [car, trimIdx, opts]);

  const configSummary =
    `${car.name} · ${trim.name} · ${color.name}` +
    (selectedOpts.length ? ` · ${selectedOpts.map((o) => o.name).join(", ")}` : "") +
    ` · ${formatPrice(total)}`;

  // lightbox keyboard control
  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight") setLightbox((i) => ((i! + 1) % gallery.length));
      if (e.key === "ArrowLeft")
        setLightbox((i) => ((i! - 1 + gallery.length) % gallery.length));
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [lightbox, gallery.length]);

  // show sticky bottom CTA on scroll
  useEffect(() => {
    const onScroll = () => {
      setShowSticky(window.scrollY > 480);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openLightbox = (i: number) => {
    setZoom(false);
    setLightbox(i);
  };

  const handlePhoneInput = (e: React.FormEvent<HTMLInputElement>) => {
    const input = e.currentTarget;
    let value = input.value.replace(/\D/g, "");
    if (value.startsWith("7")) value = value.substring(1);
    if (value.startsWith("8")) value = value.substring(1);

    let formatted = "+7";
    if (value.length > 0) {
      formatted += " (" + value.substring(0, 3);
    }
    if (value.length > 3) {
      formatted += ") " + value.substring(3, 6);
    }
    if (value.length > 6) {
      formatted += "-" + value.substring(6, 8);
    }
    if (value.length > 8) {
      formatted += "-" + value.substring(8, 10);
    }
    input.value = value.length === 0 ? "" : formatted;
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const phone = String(data.get("phone"));
    if (phone.length < 18) {
      alert("Пожалуйста, введите полный номер телефона в формате +7 (XXX) XXX-XX-XX");
      return;
    }
    // payload ready for a backend / CRM — currently mocked
    const payload = {
      name: data.get("name"),
      phone,
      comment: data.get("comment"),
      car: car.slug,
      configuration: { trim: trim.name, color: color.name, options: selectedOpts.map((o) => o.name) },
      price: total,
    };
    void payload; // ready to POST to a backend / CRM — currently mocked
    setSent(true);
  };

  const main = gallery[shot];

  /* spec table */
  const specGroups: { group: string; rows: [string, string][] }[] = [
    {
      group: "Двигатель и динамика",
      rows: [
        ["Тип двигателя", car.fuelType],
        ["Мощность", `${eff.powerHp} л.с.`],
        ["Разгон 0–100 км/ч", `${accel(eff.acceleration)} с`],
        ["Максимальная скорость", `${eff.topSpeed} км/ч`],
        ...(eff.rangeKm ? ([["Запас хода", `${eff.rangeKm} км`]] as [string, string][]) : []),
        ...(car.battery ? ([["Батарея / питание", car.battery]] as [string, string][]) : []),
        ...(car.consumption ? ([["Расход", car.consumption]] as [string, string][]) : []),
      ],
    },
    {
      group: "Трансмиссия и кузов",
      rows: [
        ["Привод", car.drivetrain],
        ["Коробка передач", car.transmission],
        ["Тип кузова", car.bodyType],
        ["Количество мест", `${car.seats}`],
      ],
    },
    {
      group: "Общее",
      rows: [
        ["Марка", car.brand],
        ["Год выпуска", `${car.year}`],
        ["Страна", car.country],
        ["Пробег", car.mileage === 0 ? "Новый" : `${car.mileage.toLocaleString("ru-RU")} км`],
        ["Наличие", car.status],
        ["Срок доставки", car.delivery],
      ],
    },
  ];

  return (
    <>
      {/* ===== top: gallery + configurator ===== */}
      <section className="container-x pt-24 pb-16 sm:pt-28">
        <Breadcrumbs
          items={[
            { label: "Главная", href: "/" },
            { label: "Каталог", href: "/catalog" },
            { label: car.name },
          ]}
        />

        <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          {/* gallery */}
          <div>
            <button
              onClick={() => openLightbox(shot)}
              aria-label="Открыть фото на весь экран"
              className="group relative block w-full overflow-hidden rounded-2xl"
            >
              <Placeholder
                label={main.label}
                src={main.src}
                tone={main.tone}
                objectPosition={main.objectPosition}
                flat={!!main.src}
                priority
                className="aspect-[16/11] w-full"
                style={shot === 0 ? { filter: getColorFilter(color.name) } : undefined}
              />
              <span className="absolute right-4 top-4 rounded-full bg-black/45 px-3 py-1.5 text-[0.6rem] font-medium uppercase tracking-wider text-white backdrop-blur transition-colors group-hover:bg-black/70">
                Увеличить
              </span>
              <span
                className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/85 px-3 py-1.5 text-[0.62rem] font-semibold uppercase tracking-wider text-ink backdrop-blur"
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ background: STATUS_STYLE[car.status] }}
                />
                {car.status}
              </span>
            </button>

            {/* thumbnails */}
            <div className="mt-3 grid grid-cols-4 gap-3">
              {gallery.map((g, i) => (
                <button
                  key={i}
                  onClick={() => setShot(i)}
                  aria-label={`Фото ${i + 1}`}
                  className="relative overflow-hidden rounded-xl transition-all duration-300"
                  style={{
                    outline: i === shot ? "2px solid var(--ink)" : "2px solid transparent",
                    outlineOffset: 2,
                  }}
                >
                  <Placeholder
                    label={g.label}
                    src={g.src}
                    tone={g.tone}
                    objectPosition={g.objectPosition}
                    flat={!!g.src}
                    hideLabel
                    className="aspect-[4/3] w-full"
                  />
                  {i !== shot && <span className="absolute inset-0 bg-white/30" />}
                </button>
              ))}
            </div>
          </div>

          {/* configurator + info */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <p className="eyebrow text-[var(--muted)]">
              {car.brand} · {car.country}
            </p>
            <h1 className="h-display mt-2 text-3xl text-ink sm:text-4xl">{car.name}</h1>
            <p className="mt-3 text-[0.92rem] leading-relaxed text-[var(--muted-2)]">
              {car.tagline}
            </p>

            {/* live price */}
            <div className="mt-6 flex items-end justify-between border-y border-[var(--line)] py-5">
              <div>
                <p className="text-[0.66rem] uppercase tracking-wider text-[var(--muted)]">
                  Стоимость под ключ
                </p>
                <p className="mt-1 text-[2rem] font-extrabold leading-none text-ink">
                  {formatPrice(total)}
                </p>
                <p className="mt-1.5 text-[0.72rem] text-[var(--muted-2)]">
                  базовая от {basePriceLabel}
                </p>
              </div>
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[0.64rem] font-semibold uppercase tracking-wider"
                style={{ background: "#f3f3f3", color: "var(--ink-soft)" }}
              >
                {car.delivery}
              </span>
            </div>

            {/* trust badges */}
            <div className="mt-4 grid grid-cols-2 gap-2 border-b border-[var(--line)] pb-5">
              {[
                { icon: MarkRing, title: "Гарантия", text: "Официальный сервис" },
                { icon: MarkHex, title: "Кредит", text: "Одобрение за 1 день" },
                { icon: MarkAperture, title: "Лизинг", text: "Физ. и юр. лицам" },
                { icon: MarkChevrons, title: "Trade-in", text: "Зачет вашего авто" },
              ].map(({ icon: Icon, title, text }) => (
                <div key={title} className="flex items-center gap-2.5 rounded-xl border border-[var(--line)] bg-[#fafafa] p-2.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ink text-white">
                    <Icon width={12} height={12} />
                  </span>
                  <div>
                    <p className="text-[0.74rem] font-bold text-ink leading-none">{title}</p>
                    <p className="text-[0.62rem] text-[var(--muted-2)] leading-none mt-1">{text}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* quick specs */}
            <div className="mt-5 grid grid-cols-3 gap-3">
              {[
                { v: `${eff.powerHp}`, u: "л.с.", l: "Мощность" },
                { v: accel(eff.acceleration), u: "с", l: "0–100" },
                eff.rangeKm
                  ? { v: `${eff.rangeKm}`, u: "км", l: "Запас хода" }
                  : { v: car.drivetrain, u: "", l: "Привод" },
              ].map((s) => (
                <div key={s.l} className="rounded-xl border border-[var(--line)] p-3">
                  <p className="flex items-baseline gap-0.5 font-extrabold text-ink">
                    <span className="text-xl">{s.v}</span>
                    <span className="text-xs font-semibold text-[var(--muted-2)]">{s.u}</span>
                  </p>
                  <p className="mt-1 text-[0.62rem] uppercase tracking-wider text-[var(--muted)]">
                    {s.l}
                  </p>
                </div>
              ))}
            </div>

            {/* colour */}
            <div className="mt-7">
              <div className="flex items-center justify-between">
                <p className="eyebrow text-[var(--muted-2)]">Цвет</p>
                <p className="text-[0.74rem] text-[var(--muted-2)]">{color.name}</p>
              </div>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {car.colors.map((c, i) => (
                  <button
                    key={c.name}
                    onClick={() => setColorIdx(i)}
                    aria-label={c.name}
                    title={`${c.name}${c.price ? ` (+${formatPrice(c.price)})` : ""}`}
                    className="relative h-9 w-9 rounded-full transition-transform duration-200 hover:scale-110"
                    style={{
                      background: c.hex,
                      border: "1px solid rgba(0,0,0,0.15)",
                      boxShadow: i === colorIdx ? "0 0 0 2px #fff, 0 0 0 4px var(--ink)" : "none",
                    }}
                  />
                ))}
              </div>
            </div>

            {/* trim */}
            <div className="mt-7">
              <p className="eyebrow text-[var(--muted-2)]">Комплектация</p>
              <div className="mt-3 flex flex-col gap-2.5">
                {car.trims.map((t, i) => {
                  const on = i === trimIdx;
                  return (
                    <button
                      key={t.name}
                      onClick={() => setTrimIdx(i)}
                      className="rounded-xl border p-4 text-left transition-colors duration-300"
                      style={{
                        borderColor: on ? "var(--ink)" : "var(--line)",
                        background: on ? "var(--ink)" : "transparent",
                        color: on ? "#fff" : "var(--ink)",
                      }}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-[0.95rem] font-bold">{t.name}</span>
                        <span className="text-[0.78rem] font-semibold">
                          {t.price === 0 ? "Базовая" : `+ ${formatPrice(t.price)}`}
                        </span>
                      </div>
                      <p
                        className="mt-1.5 text-[0.74rem] leading-relaxed"
                        style={{ color: on ? "rgba(255,255,255,0.7)" : "var(--muted-2)" }}
                      >
                        {t.features.join(" · ")}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* options */}
            <div className="mt-7">
              <p className="eyebrow text-[var(--muted-2)]">Дополнительные пакеты</p>
              <div className="mt-3 flex flex-col gap-2.5">
                {car.options.map((o, i) => {
                  const on = opts[i];
                  return (
                    <button
                      key={o.name}
                      onClick={() =>
                        setOpts((prev) => prev.map((v, j) => (j === i ? !v : v)))
                      }
                      className="flex items-center gap-3 rounded-xl border p-3.5 text-left transition-colors duration-300"
                      style={{ borderColor: on ? "var(--ink)" : "var(--line)" }}
                    >
                      <span
                        className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors"
                        style={{
                          borderColor: on ? "var(--ink)" : "var(--line)",
                          background: on ? "var(--ink)" : "transparent",
                          color: "#fff",
                        }}
                      >
                        {on && <span className="text-[0.7rem] leading-none">✓</span>}
                      </span>
                      <span className="flex-1">
                        <span className="block text-[0.84rem] font-semibold text-ink">
                          {o.name}
                        </span>
                        <span className="block text-[0.72rem] text-[var(--muted-2)]">
                          {o.desc}
                        </span>
                      </span>
                      <span className="text-[0.78rem] font-semibold text-ink">
                        + {formatPrice(o.price)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* CTA */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href="#lead"
                className="group/cta flex flex-1 items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-[0.74rem] font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[var(--accent)]"
              >
                Оставить заявку
                <ArrowUpRight className="transition-transform duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
              </a>
              <a
                href="tel:+78000000000"
                className="flex items-center justify-center gap-2 rounded-full border border-[var(--line)] px-6 py-3.5 text-[0.74rem] font-semibold uppercase tracking-wider text-ink transition-colors hover:border-ink"
              >
                <Phone />
                Звонок
              </a>
            </div>
            <p className="mt-3 text-[0.72rem] leading-relaxed text-[var(--muted)]">
              Итоговая стоимость рассчитана для выбранной конфигурации и уже включает доставку,
              таможню и оформление.
            </p>
          </div>
        </div>
      </section>

      {/* ===== highlights strip ===== */}
      <section className="border-y border-[var(--line)] bg-[#fafafa]">
        <div className="container-x grid grid-cols-1 divide-y divide-[var(--line)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {car.highlights.map((h) => (
            <div key={h.title} className="py-7 sm:px-6 sm:py-9 sm:first:pl-0">
              <p className="text-3xl font-extrabold text-ink">{h.title}</p>
              <p className="mt-2 text-[0.84rem] text-[var(--muted-2)]">{h.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== description ===== */}
      <section className="container-x py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.3fr_1fr]">
          <Reveal>
            <p className="eyebrow text-[var(--muted-2)]">О модели</p>
            <h2 className="h-display mt-3 max-w-xl text-3xl text-ink sm:text-4xl">
              {car.tagline}
            </h2>
            <div className="mt-6 space-y-4">
              {car.description.map((p, i) => (
                <p key={i} className="text-[0.95rem] leading-relaxed text-[var(--ink-soft)]">
                  {p}
                </p>
              ))}
            </div>
          </Reveal>
          <Reveal delay={100} className="lg:pt-2">
            <div className="overflow-hidden rounded-2xl">
              <Placeholder
                label={gallery[2]?.label ?? car.name}
                src={gallery[2]?.src}
                tone={gallery[2]?.tone}
                objectPosition={gallery[2]?.objectPosition}
                flat={!!gallery[2]?.src}
                className="aspect-[4/5] w-full"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ===== spec table ===== */}
      <section className="bg-[#fafafa] py-20">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow text-[var(--muted-2)]">Характеристики</p>
            <h2 className="h-display mt-3 text-3xl text-ink sm:text-4xl">
              Технические характеристики
            </h2>
          </Reveal>
          <div className="mt-10 grid grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-2">
            {specGroups.map((g) => (
              <Reveal as="div" key={g.group}>
                <p className="text-[0.78rem] font-bold uppercase tracking-wider text-[var(--accent)]">
                  {g.group}
                </p>
                <dl className="mt-4">
                  {g.rows.map(([k, v]) => (
                    <div
                      key={k}
                      className="flex items-baseline justify-between gap-4 border-b border-[var(--line)] py-3"
                    >
                      <dt className="text-[0.84rem] text-[var(--muted-2)]">{k}</dt>
                      <dd className="text-right text-[0.86rem] font-semibold text-ink">{v}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== additional gallery ===== */}
      <section className="container-x py-20">
        <Reveal>
          <p className="eyebrow text-[var(--muted-2)]">Галерея</p>
          <h2 className="h-display mt-3 text-3xl text-ink sm:text-4xl">
            Экстерьер, интерьер и детали
          </h2>
        </Reveal>
        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {gallery.map((g, i) => (
            <button
              key={i}
              onClick={() => openLightbox(i)}
              className="group relative overflow-hidden rounded-2xl"
            >
              <div className="transition-transform duration-700 group-hover:scale-105">
                <Placeholder
                  label={g.label}
                  src={g.src}
                  tone={g.tone}
                  objectPosition={g.objectPosition}
                  flat={!!g.src}
                  hideLabel
                  className="aspect-[4/3] w-full"
                />
              </div>
              <span className="absolute bottom-3 left-3 rounded-full bg-black/50 px-2.5 py-1 text-[0.56rem] font-medium uppercase tracking-wider text-white backdrop-blur">
                {g.label.split("·").pop()?.trim()}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* ===== benefits ===== */}
      <section className="bg-night py-20 text-white">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow text-white/55">Почему chinacar</p>
            <h2 className="h-display mt-3 max-w-xl text-3xl text-white sm:text-4xl">
              Берём на себя всё — от выкупа до номеров
            </h2>
          </Reveal>
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {BENEFITS.map(({ icon: Icon, title, text }, i) => (
              <Reveal
                as="div"
                key={title}
                delay={(i % 3) * 70}
                className="rounded-2xl border border-white/12 bg-white/[0.04] p-6 transition-colors duration-300 hover:bg-white/[0.07]"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white">
                  <Icon />
                </span>
                <h3 className="mt-4 text-lg font-bold text-white">{title}</h3>
                <p className="mt-1.5 text-[0.84rem] leading-relaxed text-white/60">{text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== similar ===== */}
      {similar.length > 0 && (
        <section className="container-x py-20">
          <Reveal>
            <p className="eyebrow text-[var(--muted-2)]">Похожие модели</p>
            <h2 className="h-display mt-3 text-3xl text-ink sm:text-4xl">
              Вам может подойти
            </h2>
          </Reveal>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {similar.map((c) => (
              <CarCard key={c.slug} car={c} />
            ))}
          </div>
          <div className="mt-10 flex justify-center">
            <Link href="/catalog" className="btn-pill btn-pill--dark">
              Весь каталог
              <ArrowUpRight className="btn-arrow" />
            </Link>
          </div>
        </section>
      )}

      {/* ===== lead form ===== */}
      <section id="lead" className="scroll-mt-24 bg-night py-20 text-white">
        <div className="container-x">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <p className="eyebrow text-white/55">Заявка</p>
              <h2 className="h-display mt-3 max-w-md text-3xl text-white sm:text-[2.6rem]">
                Оставьте заявку на {car.name}
              </h2>
              <p className="mt-5 max-w-md text-[0.9rem] leading-relaxed text-white/60">
                Менеджер свяжется с вами, подтвердит конфигурацию и рассчитает точную стоимость с
                учётом курса, доставки и оформления.
              </p>

              {/* config summary */}
              <div className="mt-8 rounded-2xl border border-white/12 bg-white/[0.04] p-5">
                <p className="eyebrow text-white/45">Ваша конфигурация</p>
                <ul className="mt-3 space-y-1.5 text-[0.86rem] text-white/80">
                  <li className="flex justify-between gap-4">
                    <span className="text-white/55">Комплектация</span>
                    <span className="font-semibold">{trim.name}</span>
                  </li>
                  <li className="flex justify-between gap-4">
                    <span className="text-white/55">Цвет</span>
                    <span className="font-semibold">{color.name}</span>
                  </li>
                  {selectedOpts.length > 0 && (
                    <li className="flex justify-between gap-4">
                      <span className="text-white/55">Пакеты</span>
                      <span className="text-right font-semibold">
                        {selectedOpts.map((o) => o.name).join(", ")}
                      </span>
                    </li>
                  )}
                  <li className="mt-2 flex justify-between gap-4 border-t border-white/10 pt-3 text-base">
                    <span className="text-white/55">Итого</span>
                    <span className="font-extrabold">{formatPrice(total)}</span>
                  </li>
                </ul>
              </div>
            </Reveal>

            <Reveal delay={100}>
              {sent ? (
                <div className="flex h-full flex-col justify-center rounded-2xl border border-white/12 bg-white/[0.04] p-8">
                  <p className="text-lg font-bold text-white">Заявка отправлена</p>
                  <p className="mt-2 text-[0.9rem] leading-relaxed text-white/65">
                    Спасибо! Мы свяжемся с вами в ближайшее время по поводу {car.name}.
                  </p>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="flex flex-col gap-4">
                  <input type="hidden" name="config" value={configSummary} readOnly />
                  <div className="flex flex-col gap-2">
                    <label htmlFor="lead-name" className="eyebrow text-white/55">
                      Имя
                    </label>
                    <input
                      id="lead-name"
                      name="name"
                      required
                      autoComplete="name"
                      placeholder="Как вас зовут"
                      className="rounded-xl border border-white/15 bg-white/[0.04] px-5 py-4 text-sm text-white placeholder:text-white/40 transition-colors focus:border-white/40 focus:bg-white/[0.07] focus:outline-none"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="lead-phone" className="eyebrow text-white/55">
                      Телефон
                    </label>
                    <input
                      id="lead-phone"
                      name="phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      placeholder="+7 (___) ___-__-__"
                      onInput={handlePhoneInput}
                      className="rounded-xl border border-white/15 bg-white/[0.04] px-5 py-4 text-sm text-white placeholder:text-white/40 transition-colors focus:border-white/40 focus:bg-white/[0.07] focus:outline-none"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="lead-comment" className="eyebrow text-white/55">
                      Комментарий
                    </label>
                    <textarea
                      id="lead-comment"
                      name="comment"
                      rows={3}
                      placeholder="Вопросы по комплектации, срокам, оплате…"
                      className="resize-none rounded-xl border border-white/15 bg-white/[0.04] px-5 py-4 text-sm text-white placeholder:text-white/40 transition-colors focus:border-white/40 focus:bg-white/[0.07] focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="group/cta mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-[0.74rem] font-semibold uppercase tracking-wider text-ink transition-colors hover:bg-[var(--accent)] hover:text-white"
                  >
                    Отправить заявку
                    <ArrowUpRight className="transition-transform duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
                  </button>
                  <p className="text-[0.72rem] leading-relaxed text-white/40">
                    Нажимая «Отправить заявку», вы соглашаетесь с политикой конфиденциальности.
                  </p>
                </form>
              )}
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===== lightbox ===== */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[100] flex flex-col bg-black/92 backdrop-blur-sm"
          onClick={() => setLightbox(null)}
        >
          <div className="flex items-center justify-between px-6 py-5 text-white">
            <span className="mono text-[0.74rem] tabular-nums text-white/70">
              0{lightbox + 1} <span className="text-white/35">/ 0{gallery.length}</span>
            </span>
            <button
              onClick={() => setLightbox(null)}
              aria-label="Закрыть"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:bg-white hover:text-ink"
            >
              ✕
            </button>
          </div>

          <div
            className="relative flex flex-1 items-center justify-center px-4 pb-6"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() =>
                setLightbox((i) => ((i! - 1 + gallery.length) % gallery.length))
              }
              aria-label="Предыдущее фото"
              className="absolute left-4 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:bg-white hover:text-ink"
            >
              <ArrowLeft />
            </button>

            <div
              onClick={() => setZoom((z) => !z)}
              className="relative max-h-full w-full max-w-5xl overflow-hidden rounded-xl"
              style={{ cursor: zoom ? "zoom-out" : "zoom-in" }}
            >
              <div
                className="transition-transform duration-300"
                style={{ transform: zoom ? "scale(1.6)" : "scale(1)" }}
              >
                <Placeholder
                  label={gallery[lightbox].label}
                  src={gallery[lightbox].src}
                  tone={gallery[lightbox].tone}
                  objectPosition={gallery[lightbox].objectPosition}
                  flat={!!gallery[lightbox].src}
                  hideLabel
                  className="aspect-[16/10] w-full"
                />
              </div>
            </div>

            <button
              onClick={() => setLightbox((i) => ((i! + 1) % gallery.length))}
              aria-label="Следующее фото"
              className="absolute right-4 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:bg-white hover:text-ink"
            >
              <ArrowRight />
            </button>
          </div>
        </div>
      )}

      {/* Mobile Sticky CTA Bar */}
      <div
        className="fixed bottom-0 inset-x-0 z-40 bg-white border-t border-[var(--line)] p-4 shadow-[0_-8px_30px_rgb(0,0,0,0.06)] flex items-center justify-between sm:hidden transition-transform duration-300"
        style={{ transform: showSticky ? "translateY(0)" : "translateY(100%)" }}
      >
        <div>
          <p className="text-[0.62rem] uppercase tracking-wider text-[var(--muted)]">Итого</p>
          <p className="text-[1.1rem] font-extrabold text-ink leading-none mt-0.5">{formatPrice(total)}</p>
        </div>
        <a
          href="#lead"
          className="rounded-full bg-ink px-6 py-2.5 text-[0.68rem] font-semibold uppercase tracking-wider text-white"
        >
          Заявка
        </a>
      </div>
    </>
  );
}
