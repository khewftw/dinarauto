"use client";

import { type FormEvent, useState } from "react";
import Placeholder, { tones } from "./Placeholder";
import { ArrowUpRight } from "./icons";

export default function FinalCTA() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="contact" className="relative w-full overflow-hidden bg-night">
      <div className="relative h-[540px] w-full sm:h-[580px] lg:h-[620px]">
        <Placeholder
          label="Авто на природе"
          src="/cta.png"
          objectPosition="center 40%"
          tone={tones.field}
          className="absolute inset-0"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(8,6,4,0.25) 0%, rgba(8,6,4,0) 28%, rgba(8,6,4,0.6) 68%, rgba(11,10,9,0.94) 100%)",
          }}
        />

        <div className="relative z-10 h-full container-x flex flex-col justify-end pb-10 sm:pb-12 lg:pb-14">
          <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between lg:gap-14">
            <h2 className="h-display shrink-0 text-3xl text-white sm:text-4xl lg:max-w-md lg:text-[3rem]">
              Готовы пригнать
              <br />
              авто из Китая?
            </h2>

            <div className="w-full max-w-md rounded-sm border border-white/15 bg-black/35 p-5 backdrop-blur-md sm:p-6">
              {sent ? (
                <p className="text-sm leading-relaxed text-white/80">
                  Заявка отправлена. Мы свяжемся с вами в ближайшее время.
                </p>
              ) : (
                <form onSubmit={onSubmit} className="flex flex-col gap-4">
                  <div>
                    <label htmlFor="cta-name" className="eyebrow text-white/50">
                      Имя
                    </label>
                    <input
                      id="cta-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Как к вам обращаться"
                      className="mt-2 w-full border-b border-white/25 bg-transparent py-2.5 text-sm text-white placeholder:text-white/35 focus:border-white/60 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="cta-phone" className="eyebrow text-white/50">
                      Телефон
                    </label>
                    <input
                      id="cta-phone"
                      name="phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      placeholder="+7 (___) ___-__-__"
                      className="mt-2 w-full border-b border-white/25 bg-transparent py-2.5 text-sm text-white placeholder:text-white/35 focus:border-white/60 focus:outline-none"
                    />
                  </div>

                  <label className="flex cursor-pointer items-start gap-3 pt-1">
                    <input
                      type="checkbox"
                      name="privacy"
                      required
                      className="mt-0.5 h-4 w-4 shrink-0 accent-white"
                    />
                    <span className="text-[0.72rem] leading-relaxed text-white/55">
                      Я согласен с{" "}
                      <a href="#" className="text-white/80 underline underline-offset-2">
                        политикой конфиденциальности
                      </a>
                    </span>
                  </label>

                  <button
                    type="submit"
                    className="btn-pill btn-pill--light mt-1 w-full justify-center sm:w-auto"
                  >
                    Отправить заявку
                    <ArrowUpRight className="btn-arrow" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
