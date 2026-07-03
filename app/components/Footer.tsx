import Logo from "./Logo";
import { YouTube, Telegram, Instagram, VK } from "./icons";

const SOCIALS = [
  { icon: YouTube, label: "YouTube", href: "https://youtube.com/chinacar" },
  { icon: Telegram, label: "Telegram", href: "https://t.me/chinacar_ru" },
  { icon: Instagram, label: "Instagram", href: "https://instagram.com/chinacar_ru" },
  { icon: VK, label: "VK", href: "https://vk.com/chinacar_ru" },
];

const COLUMNS = [
  {
    head: "Адрес",
    lines: [
      { text: "г. Москва", href: "" },
      { text: "Пресненская наб., 12", href: "" }
    ],
  },
  {
    head: "Контакты",
    lines: [
      { text: "info@chinacar.ru", href: "mailto:info@chinacar.ru" },
      { text: "+7 495 123-45-67", href: "tel:+74951234567" }
    ],
  },
  {
    head: "Каталог",
    lines: [
      { text: "Электромобили", href: "/catalog?category=Электро" },
      { text: "Гибриды", href: "/catalog?category=Гибрид" },
      { text: "Бензиновые", href: "/catalog?category=Бензин" }
    ],
  },
  {
    head: "Компания",
    lines: [
      { text: "О нас", href: "/#about" },
      { text: "Отзывы", href: "/#reviews" },
      { text: "Контакты", href: "/#contact" }
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-night text-white">
      {/* social row */}
      <div className="container-x">
        <ul className="grid grid-cols-2 divide-white/10 border-b border-white/10 sm:grid-cols-4 sm:divide-x">
          {SOCIALS.map(({ icon: Icon, label, href }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-center gap-2 py-5 text-[0.66rem] uppercase tracking-[0.16em] text-white/70 transition-colors hover:text-white"
              >
                <Icon className="opacity-80 transition-transform duration-300 group-hover:scale-110" />
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* main */}
      <div className="container-x grid grid-cols-2 gap-x-8 gap-y-12 py-16 md:grid-cols-12">
        <div className="col-span-2 md:col-span-4">
          <h3 className="text-2xl font-semibold leading-snug tracking-tight">
            Ваш автомобиль из Китая.
            <br />
            Доставка под ключ.
          </h3>
          <div className="mt-10">
            <Logo variant="light" className="text-2xl" />
          </div>
        </div>

        <div className="col-span-2 grid grid-cols-2 gap-x-8 gap-y-12 md:col-span-7 md:col-start-6 md:grid-cols-2">
          {COLUMNS.map((col) => (
            <div key={col.head}>
              <p className="eyebrow text-white/50">{col.head}</p>
              <ul className="mt-4 space-y-2">
                {col.lines.map((line) => (
                  <li key={line.text}>
                    {line.href ? (
                      <a
                        href={line.href}
                        className="text-[0.82rem] text-white/75 transition-colors hover:text-white"
                      >
                        {line.text}
                      </a>
                    ) : (
                      <span className="text-[0.82rem] text-white/75">{line.text}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* bottom bar */}
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-start justify-between gap-3 py-6 sm:flex-row sm:items-center">
          <p className="text-[0.7rem] text-white/45">
            © {new Date().getFullYear()} chinacar. Все права защищены
          </p>
          <div className="flex gap-6">
            <a href="/privacy" className="text-[0.7rem] text-white/45 transition-colors hover:text-white">
              Политика конфиденциальности
            </a>
            <a href="/terms" className="text-[0.7rem] text-white/45 transition-colors hover:text-white">
              Условия использования
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
