import Header from "../components/Header";
import Footer from "../components/Footer";

export default function TermsPage() {
  return (
    <>
      <Header />
      <main className="bg-paper pt-28 pb-24">
        <article className="container-x max-w-3xl">
          <h1 className="h-display text-4xl text-ink">Условия использования</h1>
          <p className="mt-6 text-[0.84rem] text-[var(--muted)]">Дата обновления: 3 июля 2026 г.</p>
          <div className="mt-8 space-y-6 text-[0.95rem] leading-relaxed text-[var(--ink-soft)]">
            <p>
              Добро пожаловать на сайт <strong>chinacar</strong>. Пользуясь нашим ресурсом, вы соглашаетесь
              с настоящими условиями.
            </p>
            <h2 className="text-xl font-bold text-ink mt-8">1. Информация на сайте</h2>
            <p>
              Вся представленная на сайте информация об автомобилях, ценах, характеристиках и комплектациях
              носит ознакомительный характер и не является публичной офертой. Итоговые условия, комплектация
              и точная стоимость фиксируются в двустороннем договоре.
            </p>
            <h2 className="text-xl font-bold text-ink mt-8">2. Использование материалов</h2>
            <p>
              Любое копирование или использование текстовых и графических материалов сайта допускается только
              с письменного согласия правообладателя или с прямой активной ссылкой на первоисточник.
            </p>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
