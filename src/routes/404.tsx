import { pageSeo } from '@/config/seo';
import { createFileRoute, Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
export const Route = createFileRoute('/404')({ staticData: { sitemap: false },
  head: () => pageSeo({ title: 'Page Not Found | ALL INDIA VAPE SERVICE SHOP', description: 'The requested ALL INDIA VAPE SERVICE SHOP page could not be found.', path: '/404', noindex: true }), component: Missing });
function Missing() { return <div className="page-container min-h-[65vh] flex flex-col justify-center items-start"><p className="eyebrow">Lost your way?</p><h1 className="font-display text-8xl md:text-9xl font-semibold">404<span className="text-primary">.</span></h1><p className="text-muted-foreground mt-5 mb-7">That page isn't part of our catalog.</p><Button asChild><Link to="/">Return home</Link></Button></div> }
