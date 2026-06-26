import Reveal from "./Reveal";
import Placeholder, { tones } from "./Placeholder";

type Card = {
  n: string;
  label: string;
  tone: string;
  phLabel: string;
  src: string;
  title?: string;
  sub?: string;
};

const CARDS: Card[] = [
  {
    n: "01",
    label: "Прямые поставки",
    tone: tones.dustBrown,
    phLabel: "Авто · аукцион Китая",
    src: "/1.png",
    title: "Выкупаем авто напрямую у дилеров и с аукционов Китая.",
  },
  {
    n: "02",
    label: "Под ключ",
    tone: tones.olive,
    phLabel: "Авто · под ключ",
    src: "/2.png",
    title: "Берём на себя растаможку, сертификацию и постановку на учёт.",
  },
  {
    n: "03",
    label: "Контроль качества",
    tone: tones.mud,
    phLabel: "Осмотр · диагностика",
    src: "/3.jpeg",
    title: "Проверяем каждый автомобиль.",
    sub: "Осмотр, диагностика и подробный фотоотчёт на каждом этапе доставки.",
  },
];

export default function FeatureCards() {
  return (
    <section className="bg-paper pb-20 sm:pb-28">
      <div className="container-x">
        <Reveal className="grid grid-cols-1 overflow-hidden rounded-sm sm:grid-cols-3">
          {CARDS.map((c) => (
            <article
              key={c.n}
              className="relative min-h-[300px] overflow-hidden bg-night sm:min-h-[330px]"
            >
              <Placeholder
                label={c.phLabel}
                src={c.src}
                tone={c.tone}
                hideLabel
                className="absolute inset-0"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-black/35"
                aria-hidden
              />

              <div className="relative z-10 flex h-full flex-col justify-between p-6">
                {/* top row: label + index */}
                <div className="flex items-start justify-between">
                  <span className="eyebrow text-white/70">{c.label}</span>
                  <span
                    className="mono font-bold leading-none text-white"
                    style={{ fontSize: "2.4rem" }}
                  >
                    {c.n}
                  </span>
                </div>

                {/* bottom copy */}
                <div className="max-w-[17rem]">
                  {c.title && (
                    <h3 className="text-lg font-medium leading-snug text-white">
                      {c.title}
                    </h3>
                  )}
                  {c.sub && (
                    <p className="mt-2 text-[0.78rem] leading-relaxed text-white/55">
                      {c.sub}
                    </p>
                  )}
                </div>
              </div>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
