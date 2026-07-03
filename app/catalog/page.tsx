import type { Metadata } from "next";
import { Suspense } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Breadcrumbs from "../components/Breadcrumbs";
import Reveal from "../components/Reveal";
import { getAllCars } from "../lib/cars";
import CatalogView from "./CatalogView";

export const metadata: Metadata = {
  title: "Каталог автомобилей из Китая, Европы и Азии",
  description:
    "Полный каталог автомобилей под ключ: электромобили, гибриды и бензиновые модели из Китая, Германии, Японии и Кореи. Фильтры по марке, цене, типу двигателя и наличию.",
  alternates: { canonical: "/catalog" },
  openGraph: {
    title: "Каталог автомобилей — chinacar",
    description:
      "Электромобили, гибриды и бензиновые авто под ключ с доставкой, таможней и оформлением.",
    url: "/catalog",
  },
};

export default function CatalogPage() {
  const cars = getAllCars();

  return (
    <>
      <Header />
      <main className="bg-paper pt-24 sm:pt-28">
        <section className="container-x pb-4">
          <Breadcrumbs
            items={[
              { label: "Главная", href: "/" },
              { label: "Каталог" },
            ]}
          />
          <Reveal>
            <p className="eyebrow mt-6 text-[var(--muted-2)]">Каталог</p>
            <h1 className="h-display mt-3 max-w-2xl text-4xl text-ink sm:text-5xl">
              Автомобили из Китая, Европы и Азии
            </h1>
          </Reveal>
          <Reveal delay={80}>
            <p className="mt-4 max-w-xl text-[0.9rem] leading-relaxed text-[var(--muted-2)]">
              Все цены указаны «под ключ» — с учётом доставки, таможни, сертификации и
              постановки на учёт. Подберём модель под ваш бюджет и задачи.
            </p>
          </Reveal>
        </section>

        <Suspense fallback={<div className="container-x py-24 text-center">Загружаем каталог…</div>}>
          <CatalogView cars={cars} />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
