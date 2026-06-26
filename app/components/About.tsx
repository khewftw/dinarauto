import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="bg-paper py-20 sm:py-28">
      <div className="container-x grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8 md:items-start">
        <Reveal className="md:col-span-2">
          <p className="eyebrow text-[var(--muted-2)] leading-5">
            О компании
          </p>
        </Reveal>

        <Reveal as="h2" delay={80} className="md:col-span-7">
          <span className="h-display block text-[1.8rem] sm:text-4xl lg:text-[2.6rem] text-ink">
            Привозим автомобили из Китая —
            <br className="hidden sm:block" /> быстро, прозрачно
            <br className="hidden sm:block" /> и полностью под ключ.
          </span>
        </Reveal>

        <Reveal delay={160} className="md:col-span-3 md:pt-2">
          <p className="text-[0.86rem] leading-relaxed text-[var(--muted-2)]">
            chinacar — это прямые контракты с площадками и дилерами Китая,
            собственная логистика и полное сопровождение сделки. Подбираем
            автомобиль под ваш бюджет, проверяем его и доставляем с гарантией — без
            скрытых платежей и посредников.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
