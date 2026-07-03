import Header from "../components/Header";
import Footer from "../components/Footer";

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className="bg-paper pt-28 pb-24">
        <article className="container-x max-w-3xl">
          <h1 className="h-display text-4xl text-ink">Политика конфиденциальности</h1>
          <p className="mt-6 text-[0.84rem] text-[var(--muted)]">Дата обновления: 3 июля 2026 г.</p>
          <div className="mt-8 space-y-6 text-[0.95rem] leading-relaxed text-[var(--ink-soft)]">
            <p>
              Компания <strong>chinacar</strong> уважает вашу конфиденциальность и обязуется защищать
              персональные данные, которые вы предоставляете через наш сайт.
            </p>
            <h2 className="text-xl font-bold text-ink mt-8">1. Сбор информации</h2>
            <p>
              Мы собираем персональные данные (такие как имя, номер телефона, комментарии к конфигурации),
              которые вы добровольно отправляете нам через формы заявок на сайте для расчета стоимости
              и консультации.
            </p>
            <h2 className="text-xl font-bold text-ink mt-8">2. Использование данных</h2>
            <p>
              Предоставленная вами информация используется исключительно для связи с вами по поводу подбора
              и доставки автомобиля, оформления документов и ответов на ваши вопросы.
            </p>
            <h2 className="text-xl font-bold text-ink mt-8">3. Безопасность</h2>
            <p>
              Мы принимаем необходимые организационные и технические меры для защиты вашей личной информации
              от несанкционированного доступа, изменения или раскрытия третьим лицам.
            </p>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
