import Logo from "./Logo";
import { YouTube, Telegram, Instagram, VK } from "./icons";

const SOCIALS = [
  { icon: YouTube, label: "YouTube" },
  { icon: Telegram, label: "Telegram" },
  { icon: Instagram, label: "Instagram" },
  { icon: VK, label: "VK" },
];

const COLUMNS = [
  {
    head: "Адрес",
    lines: ["г. Москва", "Пресненская наб., 12"],
  },
  {
    head: "Контакты",
    lines: ["info@chinacar.ru", "+7 495 123-45-67"],
  },
  {
    head: "Каталог",
    lines: ["Электромобили", "Гибриды", "Бензиновые"],
    links: true,
  },
  {
    head: "Компания",
    lines: ["О нас", "Отзывы", "Контакты"],
    links: true,
  },
];

export default function Footer() {
  return (
    <footer className="bg-night text-white">
      {/* social row */}
      <div className="container-x">
        <ul className="grid grid-cols-2 divide-white/10 border-b border-white/10 sm:grid-cols-4 sm:divide-x">
          {SOCIALS.map(({ icon: Icon, label }) => (
            <li key={label}>
              <a
                href="#"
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
                  <li key={line}>
                    {col.links ? (
                      <a
                        href="#"
                        className="text-[0.82rem] text-white/75 transition-colors hover:text-white"
                      >
                        {line}
                      </a>
                    ) : (
                      <span className="text-[0.82rem] text-white/75">{line}</span>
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
            <a href="#" className="text-[0.7rem] text-white/45 transition-colors hover:text-white">
              Политика конфиденциальности
            </a>
            <a href="#" className="text-[0.7rem] text-white/45 transition-colors hover:text-white">
              Условия использования
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
