import { products } from '@/data/products';
import type { CategoryName } from '@/data/catalog/types';

const mainShopCategories: CategoryName[] = ['Elf Bar', 'IGET Vape', 'Nic Salts', 'Terra'];

// Homepage merchandising is deliberately restricted to the four main shop categories.
export const homeCatalogProducts = products.filter((product) => mainShopCategories.includes(product.category));
export const homeTrendingProducts = homeCatalogProducts.filter((product) => product.trending);
export const homeBestSellerProducts = homeCatalogProducts.filter((product) => product.bestseller);

// Premium Collection includes the entire main-shop range, including featured products.
export const homeCollectionProducts = homeCatalogProducts;
