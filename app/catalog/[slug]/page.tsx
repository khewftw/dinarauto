import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import {
  getAllCars,
  getCarBySlug,
  getSimilarCars,
  buildGallery,
  formatPrice,
  priceFromLabel,
} from "../../lib/cars";
import ProductView from "./ProductView";

const SITE_URL = "https://chinacar.ru";

export function generateStaticParams() {
  return getAllCars().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const car = getCarBySlug(slug);
  if (!car) return { title: "Автомобиль не найден" };

  const title = `${car.name} — ${priceFromLabel(car)} под ключ`;
  const description = `${car.name}: ${car.tagline}. ${car.powerHp} л.с., ${car.fuelType}, привод ${car.drivetrain.toLowerCase()}. Доставка из ${car.country === "Китай" ? "Китая" : car.country} под ключ — таможня, сертификация, учёт. ${priceFromLabel(car)}.`;
  const url = `/catalog/${car.slug}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      title: `${car.name} — chinacar`,
      description,
      url,
      ...(car.img ? { images: [{ url: car.img, alt: car.name }] } : {}),
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const car = getCarBySlug(slug);
  if (!car) notFound();

  const gallery = buildGallery(car);
  const similar = getSimilarCars(car, 3);

  const availability =
    car.status === "В наличии"
      ? "https://schema.org/InStock"
      : car.status === "В пути"
        ? "https://schema.org/PreOrder"
        : "https://schema.org/PreOrder";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: car.name,
    brand: { "@type": "Brand", name: car.brand },
    category: `${car.bodyType}, ${car.category}`,
    description: car.tagline,
    ...(car.img ? { image: SITE_URL + car.img } : {}),
    offers: {
      "@type": "Offer",
      priceCurrency: "RUB",
      price: car.basePrice,
      availability,
      url: `${SITE_URL}/catalog/${car.slug}`,
      priceValidUntil: `${new Date().getFullYear() + 1}-12-31`,
      seller: { "@type": "Organization", name: "chinacar" },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main className="bg-paper">
        <ProductView
          car={car}
          gallery={gallery}
          similar={similar}
          basePriceLabel={formatPrice(car.basePrice)}
        />
      </main>
      <Footer />
    </>
  );
}
