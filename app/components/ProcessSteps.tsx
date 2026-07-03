import Reveal from "./Reveal";
import { ArrowUpRight } from "./icons";

type Step = {
  n: number;
  title: string;
  text: string;
  action?: { label: string; href: string };
};

const STEPS: Step[] = [
  {
    n: 1,
    title: "Бесплатная консультация",
    text: "Анализируем стоимость автомобиля с учётом пожеланий заказчика",
    action: { label: "Оставить заявку", href: "#contact" },
  },
  {
    n: 2,
    title: "Заключение договора",
    text: "Согласовываем стоимость автомобиля, его технические данные, прописываем условия в договоре",
    action: { label: "Скачать образец договора", href: "/dogovor_sample.pdf" },
  },
  {
    n: 3,
    title: "Внесение предоплаты",
    text: "Предоплата по договору перечисляется на расчётный счёт компании или в кассу в офисе",
  },
  {
    n: 4,
    title: "Подбор автомобиля",
    text: "Осуществляем поиск и всестороннюю проверку выбранного авто",
  },
  {
    n: 5,
    title: "Покупка автомобиля",
    text: "Выкупаем одобренный заказчиком вариант",
  },
  {
    n: 6,
    title: "Доставка в Россию",
    text: "Готовим документы и экспортируем автомобиль из Китая в Россию",
  },
];

export default function ProcessSteps() {
  return (
    <section id="process" className="bg-paper py-20 sm:py-28">
      <div className="container-x">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <p className="eyebrow text-[var(--muted-2)]">Как мы работаем</p>
            <h2 className="h-display mt-3 max-w-xl text-4xl text-ink sm:text-5xl">
              Шесть шагов
              <br className="hidden sm:block" />
              до вашего авто
            </h2>
          </Reveal>
          <Reveal delay={80}>
            <p className="max-w-sm text-[0.86rem] leading-relaxed text-[var(--muted-2)]">
              Прозрачный процесс от первой консультации до постановки на учёт.
              На каждом этапе вы знаете, что происходит и сколько это стоит.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((step, idx) => (
            <Reveal
              key={step.n}
              delay={idx * 60}
              className="group flex min-h-[220px] flex-col justify-between bg-paper p-6 sm:p-7"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <p className="eyebrow text-[var(--muted)]">Шаг {step.n}</p>
                  <span
                    className="mono font-bold leading-none text-[var(--line)] transition-colors duration-300 group-hover:text-[var(--muted)]"
                    style={{ fontSize: "2.4rem" }}
                    aria-hidden
                  >
                    0{step.n}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-semibold tracking-tight text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-[0.84rem] leading-relaxed text-[var(--muted-2)]">
                  {step.text}
                </p>
              </div>

              {step.action && (
                <a
                  href={step.action.href}
                  download={step.action.href.endsWith(".pdf") ? "dogovor_sample.pdf" : undefined}
                  target={step.action.href.startsWith("http") || step.action.href.endsWith(".pdf") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="group/link mt-6 inline-flex items-center gap-2 text-[0.72rem] font-semibold uppercase tracking-wider text-ink transition-colors hover:text-[var(--accent)]"
                >
                  {step.action.label}
                  <ArrowUpRight className="transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                </a>
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
