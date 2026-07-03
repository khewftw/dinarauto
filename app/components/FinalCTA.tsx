"use client";

import { type FormEvent, useState } from "react";
import Placeholder, { tones } from "./Placeholder";
import { ArrowUpRight, YouTube, Telegram, Instagram, VK } from "./icons";

const SOCIALS = [
  { icon: YouTube, label: "YouTube", href: "#" },
  { icon: Telegram, label: "Telegram", href: "#" },
  { icon: Instagram, label: "Instagram", href: "#" },
  { icon: VK, label: "VK", href: "#" },
];

export default function FinalCTA() {
  const [sent, setSent] = useState(false);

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
    setSent(true);
  };

  return (
    <section id="contact" className="relative w-full overflow-hidden bg-night">
      <div className="relative flex min-h-[640px] w-full flex-col sm:min-h-[680px]">
        <Placeholder
          label="Авто на природе"
          src="/cta.png"
          objectPosition="center 35%"
          tone={tones.field}
          className="absolute inset-0"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(8,6,4,0.25) 0%, rgba(8,6,4,0) 26%, rgba(8,6,4,0.6) 64%, rgba(11,10,9,0.97) 100%)",
          }}
        />

        <div className="relative z-10 mt-auto w-full container-x pb-12 pt-16 sm:pb-16">
          <h2 className="h-display max-w-2xl text-4xl text-white sm:text-5xl lg:text-[3.4rem]">
            Готовы пригнать
            <br />
            авто из Китая?
          </h2>

          {/* unified contact block */}
          <div className="mt-8 overflow-hidden rounded-sm border border-white/15 bg-black/35 backdrop-blur-md">
            {sent ? (
              <p className="px-6 py-8 text-sm leading-relaxed text-white/80">
                Заявка отправлена. Мы свяжемся с вами в ближайшее время.
              </p>
            ) : (
              <form
                onSubmit={onSubmit}
                className="grid grid-cols-1 divide-y divide-white/12 sm:grid-cols-[1fr_1fr_auto] sm:divide-x sm:divide-y-0"
              >
                <input
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  aria-label="Как вас зовут"
                  placeholder="Как вас зовут"
                  className="bg-transparent px-6 py-5 text-sm text-white placeholder:text-white/45 transition-colors focus:bg-white/5 focus:outline-none"
                />
                <input
                  name="phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  aria-label="Номер телефона"
                  placeholder="+7 (___) ___-__-__"
                  onInput={handlePhoneInput}
                  className="bg-transparent px-6 py-5 text-sm text-white placeholder:text-white/45 transition-colors focus:bg-white/5 focus:outline-none"
                />
                <button
                  type="submit"
                  className="group/cta flex items-center justify-center gap-2 bg-white px-8 py-5 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-ink transition-colors hover:bg-white/90"
                >
                  Отправить заявку
                  <ArrowUpRight className="transition-transform duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
                </button>
              </form>
            )}

          </div>

          <p className="mt-4 text-[0.72rem] text-white/45">
            Нажимая «Отправить заявку», вы соглашаетесь с{" "}
            <a href="#" className="text-white/70 underline underline-offset-2">
              политикой конфиденциальности
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
