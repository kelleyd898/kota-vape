import { breadcrumbJsonLd, pageSeo } from '@/config/seo';
import { createFileRoute, Link, notFound } from '@tanstack/react-router';
import { MapPin } from 'lucide-react';
import { cities } from '@/data/cities';
import { products } from '@/data/products';
import { replacementPods } from '@/data/catalog/replacementPods';
import { ProductCard } from '@/components/site/ProductCard';

export const Route = createFileRoute('/vape-in/$city')({
  loader: ({ params }) => {
    const city = cities.find((item) => item.slug === params.city);
    if (!city) throw notFound();
    return city;
  },
  staticData: { sitemap: true },
  head: ({ loaderData, params }) => {
    if (!loaderData) return pageSeo({ title: 'City not found | ALL INDIA VAPE SERVICE SHOP', description: 'Explore the ALL INDIA VAPE SERVICE SHOP city catalog.', path: `/vape-in/${params.city}`, noindex: true });
    const path = `/vape-in/${loaderData.slug}`;
    return {
      ...pageSeo({
        title: `Vape in ${loaderData.name} | Vape Shop & Delivery in ${loaderData.name}`,
        description: `Looking for a vape shop in ${loaderData.name}, ${loaderData.state}? Browse Elf Bar, IGET Vape, Terra and replacement pods at ALL INDIA VAPE SERVICE SHOP and order on WhatsApp with all India delivery.`,
        path,
      }),
      scripts: [breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: `Vape in ${loaderData.name}`, path }])],
    };
  },
  component: CityCatalog,
});

function CityCatalog() {
  const city = Route.useLoaderData();
  return <div className="page-container py-8 md:py-14">
    <nav aria-label="Breadcrumb" className="mb-8 text-xs text-muted-foreground"><Link to="/" className="hover:text-primary">Home</Link> / <span className="text-foreground">{city.name}</span></nav>
    <div className="border-b border-border pb-8 md:pb-10">
      <p className="eyebrow flex items-center gap-2"><MapPin size={14} /> {city.serviceArea}</p>
      <h1 className="font-display text-5xl md:text-8xl font-semibold leading-none">Vape in <span className="text-primary">{city.name}</span></h1>
      <p className="mt-5 text-sm md:text-base text-muted-foreground">Explore our product catalog and information from {city.name}.</p>
    </div>
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-5 py-8 md:py-12">
      {[...products, ...replacementPods].map((product) => <ProductCard key={product.id} product={product} />)}
    </div>
  </div>;
}