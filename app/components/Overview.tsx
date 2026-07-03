import Reveal from "./Reveal";
import { MarkAperture, MarkChevrons, MarkHex } from "./icons";

const POINTS = [
  { icon: MarkAperture, label: "Подбор и выкуп автомобиля" },
  { icon: MarkChevrons, label: "Таможня, сертификация и логистика" },
  { icon: MarkHex, label: "Гарантия и сервисная поддержка" },
];

export default function Overview() {
  return (
    <section id="overview" className="bg-paper py-20 sm:py-28">
      <div className="container-x">
        <Reveal as="h2" className="h-display max-w-3xl text-4xl text-ink sm:text-5xl lg:text-[3.4rem]">
          Прозрачно на каждом этапе.
          <br />
          Поможем с выбором.
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-12">
          <Reveal className="md:col-span-4">
            <p className="text-sm italic text-[var(--muted-2)]">Как мы работаем</p>
          </Reveal>

          <div className="md:col-span-7 md:col-start-6">
            <Reveal as="p" className="text-[0.95rem] leading-relaxed text-[var(--ink-soft)]">
              От подбора до выдачи мы сопровождаем каждую сделку. Прозрачные цены,
              фиксированные сроки и полный контроль качества — вы всегда знаете, на
              каком этапе находится ваш автомобиль и сколько он стоит «под ключ».
            </Reveal>

            <ul className="mt-10">
              {POINTS.map(({ icon: Icon, label }, idx) => (
                <Reveal
                  as="li"
                  key={label}
                  delay={idx * 90}
                  className="group flex items-center gap-4 border-t border-[var(--line)] py-5 last:border-b"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink text-white transition-transform duration-300 group-hover:scale-105">
                    <Icon />
                  </span>
                  <span className="text-sm font-medium text-ink">{label}</span>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
