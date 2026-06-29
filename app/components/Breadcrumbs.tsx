import Link from "next/link";

export type Crumb = { label: string; href?: string };

/**
 * Visual breadcrumbs + schema.org BreadcrumbList JSON-LD.
 * `baseUrl` is used to build absolute item URLs for the structured data.
 */
export default function Breadcrumbs({
  items,
  baseUrl = "https://chinacar.ru",
}: {
  items: Crumb[];
  baseUrl?: string;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      ...(c.href ? { item: baseUrl + c.href } : {}),
    })),
  };

  return (
    <nav aria-label="Хлебные крошки" className="text-[0.74rem]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ol className="flex flex-wrap items-center gap-1.5 text-[var(--muted-2)]">
        {items.map((c, i) => {
          const last = i === items.length - 1;
          return (
            <li key={c.label} className="flex items-center gap-1.5">
              {c.href && !last ? (
                <Link href={c.href} className="transition-colors hover:text-ink">
                  {c.label}
                </Link>
              ) : (
                <span className={last ? "text-ink" : undefined} aria-current={last ? "page" : undefined}>
                  {c.label}
                </span>
              )}
              {!last && <span className="text-[var(--line)]">/</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
