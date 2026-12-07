import { pageSeo } from '@/config/seo';
import { createFileRoute } from '@tanstack/react-router';
import { categories } from '@/data/categories';
import { Link } from '@tanstack/react-router';
import { ArrowUpRight } from 'lucide-react';
export const Route = createFileRoute('/brands')({ staticData: { sitemap: true },
  head: () => pageSeo({ title: 'Vape Brands in India | ALL INDIA VAPE SERVICE SHOP', description: 'Explore the vape brands available at ALL INDIA VAPE SERVICE SHOP and order online with all India delivery.', path: '/brands' }), component: Brands });
function Brands() { return <div className="page-container py-10 md:py-16"><p className="eyebrow">Catalog index</p><h1 className="section-title mb-5">Brands we cover</h1><p className="text-muted-foreground mb-12">Explore product profiles by brand.</p><div className="grid sm:grid-cols-2 gap-4">{categories.map(c => <Link key={c.slug} to="/shop" search={{ q: '', category: c.name }} className="flex items-center justify-between border border-border bg-card p-7 hover:border-primary transition-colors"><div><h2 className="font-display text-3xl">{c.name}</h2><p className="text-muted-foreground text-sm mt-2">Browse {c.name} products</p></div><ArrowUpRight className="text-primary"/></Link>)}</div></div> }
