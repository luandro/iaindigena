export const PUBLIC_SITE_URL = "https://iaindigena.lovable.app";
export const SITE_NAME = "IA Indígena Soberana";
export const ORGANIZATION_NAME = "Associação Portal sem Porteiras";

/** Canonical URLs always use the public origin, never a preview or deployment path. */
export function publicUrl(path = "/") {
  return new URL(path, `${PUBLIC_SITE_URL}/`).toString();
}

/** Keep Markdown-authored titles from closing the script element. */
export function jsonLd(value: unknown) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

export function breadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: publicUrl(item.path),
    })),
  };
}
