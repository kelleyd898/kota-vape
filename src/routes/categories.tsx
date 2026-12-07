import { pageSeo } from '@/config/seo';
import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowUpRight } from 'lucide-react';
import { categories } from '@/data/categories';
import { products } from '@/data/products';
export const Route = createFileRoute('/categories')({ staticData: { sitemap: true },
  head: () => pageSeo({ title: 'Vape Categories | Elf Bar, IGET Vape, Nic Salts & Terra', description: 'Browse vape categories at ALL INDIA VAPE SERVICE SHOP: Elf Bar, IGET Vape, Nic Salts and Terra, with all India delivery.', path: '/categories' }), component: Categories });
function Categories() { return <div className="page-container py-10 md:py-16"><p className="eyebrow">Browse the catalog</p><h1 className="section-title mb-5">Explore by brand</h1><p className="text-muted-foreground mb-12 max-w-xl">Looking for an authentic vape shop in India? Find information organized around the names in our catalog, and check product authenticity directly.</p><div className="grid grid-cols-2 md:grid-cols-4 gap-4">{categories.map(c => <Link key={c.slug} to="/shop" search={{ q: '', category: c.name }} className="group border border-border bg-card overflow-hidden"><div className="p-5 flex items-center justify-between"><div><h2 className="font-display text-2xl">{c.name}</h2><p className="text-xs text-muted-foreground mt-1">{(() => { const n = products.filter(p => p.category === c.name).length; return `${n} product${n === 1 ? '' : 's'}`; })()}</p></div><ArrowUpRight className="text-primary shrink-0" size={18}/></div></Link>)}</div></div> }
