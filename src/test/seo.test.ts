import { describe, expect, it } from 'vitest';
import { pageSeo, SITE_URL } from '@/config/seo';

describe('page search metadata', () => {
  it('uses the deployed custom domain as the public site origin', () => {
    expect(SITE_URL).toBe('https://www.vipeshopnearme.in');
  });

  it('points the canonical and share address at the page itself', () => {
    const seo = pageSeo({ title: 'Shop', description: 'Shop page', path: '/shop' });
    expect(seo.links).toEqual([{ rel: 'canonical', href: `${SITE_URL}/shop` }]);
    expect(seo.meta).toContainEqual({ property: 'og:url', content: `${SITE_URL}/shop` });
  });

  it('keeps hidden pages out of search and without a canonical', () => {
    const seo = pageSeo({ title: 'Missing', description: 'Missing', path: '/404', noindex: true });
    expect(seo.links).toEqual([]);
    expect(seo.meta).toContainEqual({ name: 'robots', content: 'noindex, follow' });
  });
});
