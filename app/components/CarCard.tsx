import Link from "next/link";
import Placeholder from "./Placeholder";
import { ArrowUpRight } from "./icons";
import { type Car, priceFromLabel } from "../lib/cars";

function specLine(car: Car): string {
  const parts = [`${car.powerHp} л.с.`];
  if (car.rangeKm) parts.push(`${car.rangeKm} км запас`);
  parts.push(`${car.acceleration.toString().replace(".", ",")} с до 100`);
  return parts.join(" · ");
}

const STATUS_STYLE: Record<string, { dot: string; text: string }> = {
  "В наличии": { dot: "#37b24d", text: "В наличии" },
  "В пути": { dot: "#e8772e", text: "В пути" },
  "Под заказ": { dot: "#868e96", text: "Под заказ" },
};

export default function CarCard({ car }: { car: Car }) {
  const status = STATUS_STYLE[car.status];
  const href = `/catalog/${car.slug}`;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--line)] bg-white transition-shadow duration-500 hover:shadow-[0_24px_60px_-30px_rgba(0,0,0,0.4)]">
      {/* image */}
      <Link href={href} className="relative block overflow-hidden" aria-label={car.name}>
        <div className="transition-transform duration-700 ease-out group-hover:scale-[1.04]">
          <Placeholder
            label={car.name}
            src={car.img}
            tone={car.tone}
            objectPosition={car.objectPosition}
            flat={!!car.img}
            className="aspect-[16/11] w-full"
          />
        </div>
        <span className="absolute left-4 top-4 rounded-full bg-white/85 px-3 py-1 text-[0.6rem] font-semibold uppercase tracking-wider text-ink backdrop-blur">
          {car.category}
        </span>
        <span className="absolute right-4 top-4 rounded-full bg-black/55 px-3 py-1 text-[0.58rem] font-medium uppercase tracking-wider text-white backdrop-blur">
          {car.country}
        </span>
      </Link>

      {/* body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="eyebrow text-[var(--muted)]">{car.brand}</p>
            <h3 className="mt-1.5 text-lg font-bold tracking-tight text-ink">
              <Link href={href} className="transition-colors hover:text-[var(--accent)]">
                {car.name}
              </Link>
            </h3>
          </div>
          <Link
            href={href}
            aria-label={`Подробнее о ${car.name}`}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--line)] text-ink transition-colors duration-300 group-hover:bg-ink group-hover:text-white"
          >
            <ArrowUpRight />
          </Link>
        </div>

        <p className="mt-3 text-[0.82rem] font-medium text-[var(--ink-soft)]">
          {specLine(car)}
        </p>
        <p className="mt-1 text-[0.78rem] text-[var(--muted-2)]">
          {car.bodyType} · {car.seats} мест · {car.transmission}
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[0.72rem] font-medium text-[var(--muted-2)]">
          <span className="inline-flex items-center gap-1.5">
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ background: status.dot }}
            />
            {status.text}
          </span>
          <span>{car.delivery}</span>
        </div>

        <div className="mt-auto flex items-end justify-between gap-3 border-t border-[var(--line)] pt-4">
          <div>
            <p className="text-[0.62rem] uppercase tracking-wider text-[var(--muted)]">
              Цена под ключ
            </p>
            <span className="text-base font-bold text-ink">{priceFromLabel(car)}</span>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href={href}
              className="rounded-full border border-[var(--line)] px-3.5 py-2 text-[0.66rem] font-semibold uppercase tracking-wider text-ink transition-colors hover:border-ink"
            >
              Подробнее
            </Link>
            <Link
              href={`${href}#lead`}
              className="rounded-full bg-ink px-3.5 py-2 text-[0.66rem] font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[var(--accent)]"
            >
              Заявка
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
