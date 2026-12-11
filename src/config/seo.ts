// Central search metadata helpers: every page builds its title, description,
// canonical and share tags here so the public address stays in one place.
export const SITE_URL = 'https://www.vipeshopnearme.in';
export const SITE_NAME = 'ALL INDIA VAPE SERVICE SHOP';

export const absoluteUrl = (path: string) => new URL(path, SITE_URL).href;

type PageSeoInput = {
  title: string;
  description: string;
  /** Path of the page itself, starting with "/". */
  path: string;
  type?: string;
  noindex?: boolean;
};

export function pageSeo({ title, description, path, type = 'website', noindex = false }: PageSeoInput) {
  const url = absoluteUrl(path);
  return {
    meta: [
      { title },
      { name: 'description', content: description },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:type', content: type },
      { property: 'og:url', content: url },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
      { name: 'robots', content: noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large' },
    ],
    links: noindex ? [] : [{ rel: 'canonical', href: url }],
  };
}

export const breadcrumbJsonLd = (items: { name: string; path: string }[]) => ({
  type: 'application/ld+json',
  children: JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  }),
});
