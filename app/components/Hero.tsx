import Placeholder, { tones } from "./Placeholder";
import { ArrowUpRight } from "./icons";

export default function Hero() {
  return (
    <section id="top" className="relative w-full h-[100svh] min-h-[620px] overflow-hidden">
      {/* background image */}
      <Placeholder
        label="Главный экран · авто на трассе"
        src="/hero.webp"
        objectPosition="center 40%"
        tone={tones.forest}
        className="absolute inset-0"
      />
      {/* readability gradients */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0) 28%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.7) 100%)",
        }}
      />

      <div className="relative z-10 h-full container-x flex flex-col justify-end pb-12 sm:pb-16">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          {/* headline */}
          <h1 className="h-display text-white text-[2.5rem] leading-[1.04] sm:text-6xl lg:text-[4.4rem]">
            <span className="block reveal is-in">Автомобиль из Китая.</span>
            <span className="block">Доставим под ключ.</span>
          </h1>

          {/* supporting copy + cta */}
          <div className="flex flex-col items-start gap-5 md:max-w-[320px] md:items-end md:text-right">
            <p className="text-[0.82rem] leading-relaxed text-white/70 max-w-[320px] md:text-right">
              Подбираем, выкупаем и привозим автомобили напрямую из Китая. Берём на
              себя таможню, сертификацию и логистику — вы получаете готовый к учёту
              автомобиль с гарантией.
            </p>
            <a href="#catalog" className="btn-pill btn-pill--light">
              Подобрать авто
              <ArrowUpRight className="btn-arrow" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
