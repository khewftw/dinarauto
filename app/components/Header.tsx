"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import { Phone, ArrowUpRight, Telegram, Instagram, VK } from "./icons";

const NAV = [
  { label: "Каталог", href: "/catalog" },
  { label: "Как мы работаем", href: "/#process" },
  { label: "О компании", href: "/#about" },
];

const MESSENGERS = [
  { icon: Telegram, label: "Telegram", href: "https://t.me/chinacar_ru" },
  { icon: Instagram, label: "Instagram", href: "https://instagram.com/chinacar_ru" },
  { icon: VK, label: "VK", href: "https://vk.com/chinacar_ru" },
];

export default function Header() {
  const pathname = usePathname();
  // pages other than the home page have a light background at the top, so the
  // header must render in its solid (dark-on-white) state from the start.
  const overHero = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const solid = scrolled || !overHero;

  useEffect(() => {
    if (!overHero) return;
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [overHero]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 transition-colors duration-500"
      style={{
        background: solid ? "rgba(255,255,255,0.92)" : "transparent",
        backdropFilter: solid ? "blur(10px)" : "none",
        borderBottom: solid ? "1px solid var(--line)" : "1px solid transparent",
      }}
    >
      <div
        className="container-x flex items-center justify-between"
        style={{ color: solid ? "var(--ink)" : "#fff", height: 64 }}
      >
        {/* left nav */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="eyebrow opacity-90 hover:opacity-100 transition-opacity relative group"
            >
              {item.label}
              <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-current transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* burger (mobile) */}
        <button
          aria-label="Меню"
          className="md:hidden flex flex-col gap-1.5 w-7"
          onClick={() => setOpen((v) => !v)}
        >
          <span
            className="h-px w-full bg-current transition-transform duration-300"
            style={open ? { transform: "translateY(3px) rotate(45deg)" } : undefined}
          />
          <span
            className="h-px w-full bg-current transition-transform duration-300"
            style={open ? { transform: "translateY(-3px) rotate(-45deg)" } : undefined}
          />
        </button>

        {/* centered logo */}
        <a
          href="/"
          className="absolute left-1/2 -translate-x-1/2"
          aria-label="chinacar — на главную"
        >
          <Logo variant={solid ? "dark" : "light"} />
        </a>

        {/* right cluster */}
        <div className="flex items-center gap-4 sm:gap-5">
          <div className="hidden sm:flex items-center gap-2">
            {MESSENGERS.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-current/25 opacity-90 transition-all duration-300 hover:scale-105 hover:opacity-100"
              >
                <Icon width={20} height={20} />
              </a>
            ))}
          </div>
          <span
            className="hidden sm:block h-3 w-px"
            style={{ background: "currentColor", opacity: 0.4 }}
          />
          <a
            href="/#contact"
            className="flex items-center gap-2 eyebrow opacity-90 hover:opacity-100 transition-opacity border-b border-current pb-0.5"
          >
            <Phone />
            Связаться
          </a>
        </div>
      </div>

      {/* mobile drawer */}
      <div
        className="md:hidden overflow-hidden transition-[max-height] duration-500 ease-out"
        style={{
          maxHeight: open ? 340 : 0,
          background: "rgba(11,10,9,0.97)",
          backdropFilter: "blur(10px)",
        }}
      >
        <nav className="container-x flex flex-col gap-6 py-8 text-white">
          {NAV.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setOpen(false)}
              className="flex items-center justify-between text-2xl font-medium tracking-tight"
            >
              {item.label}
              <ArrowUpRight className="opacity-60" />
            </a>
          ))}
          <a
            href="/#contact"
            onClick={() => setOpen(false)}
            className="eyebrow flex items-center gap-2 pt-2 text-white/70"
          >
            <Phone /> Связаться
          </a>
        </nav>
      </div>
    </header>
  );
}
