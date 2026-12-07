import { createFileRoute } from "@tanstack/react-router";
import { getRouterInstance } from "@tanstack/react-start";
import { SITE_URL } from "@/config/seo";
import { cities } from "@/data/cities";
import { products } from "@/data/products";
import { replacementPods } from "@/data/catalog/replacementPods";
import {
  isSitemapRouteIncluded,
  sitemapPathForLocation,
  sitemapStaticPaths,
  sitemapXML,
  type SitemapEntry,
} from "@/lib/sitemap";

const BASE_URL = SITE_URL;

export const Route = createFileRoute("/sitemap.xml")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      GET: async () => {
        const router = await getRouterInstance();
        const entries: SitemapEntry[] = sitemapStaticPaths(router).map((path) => ({ path }));

        // Every product page, replacement pods included.
        const productRouteId = "/product/$slug";
        if (isSitemapRouteIncluded(router.routesById[productRouteId])) {
          for (const product of [...products, ...replacementPods]) {
            const location = router.buildLocation({
              to: "/product/$slug",
              params: { slug: product.slug },
              search: () => ({}),
              hash: "",
            });
            const path = sitemapPathForLocation(router, location, productRouteId);
            if (path) entries.push({ path });
          }
        }

        // Every "Vape in <city>" page.
        const cityRouteId = "/vape-in/$city";
        if (isSitemapRouteIncluded(router.routesById[cityRouteId])) {
          for (const city of cities) {
            const location = router.buildLocation({
              to: "/vape-in/$city",
              params: { city: city.slug },
              search: () => ({}),
              hash: "",
            });
            const path = sitemapPathForLocation(router, location, cityRouteId);
            if (path) entries.push({ path });
          }
        }

        if (entries.length === 0) {
          return new Response(
            'No pages are included in this sitemap. Check route decisions and ancestor exclusions. Setting "exclude-subtree" on the root excludes the entire site.',
            { status: 404, headers: { "Cache-Control": "no-store" } },
          );
        }
        return new Response(sitemapXML(BASE_URL, entries), {
          headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" },
        });
      },
    },
  },
});
