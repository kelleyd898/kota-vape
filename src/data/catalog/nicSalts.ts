import cubano from '@/assets/products/545.webp';
import blueberryPomegranate from '@/assets/products/531.webp';
import blueberryMist from '@/assets/products/529.webp';
import bananaIce from '@/assets/products/517.webp';
import type { Product } from './types';

export const nicSaltsProducts: Product[] = [
{ id: 12, slug: 'cubano-vgod-nicotine-salt', name: 'Cubano VGOD Nicotine Salt', sku: null, image: cubano, price: 1400, category: 'Nic Salts', bestseller: false, relatedProducts: [] },
{ id: 3, slug: 'blueberry-pomegranate-pod-salt-nicotine-salt', name: 'Blueberry Pomegranate POD SALT Nicotine Salt', sku: null, image: blueberryPomegranate, price: 1400, category: 'Nic Salts', bestseller: false, relatedProducts: ['blueberry-mist-pod-salt-nicotine-salt', 'banana-ice-pod-salt-nicotine-salt'] },
{ id: 2, slug: 'blueberry-mist-pod-salt-nicotine-salt', name: 'Blueberry Mist POD SALT Nicotine Salt', sku: null, image: blueberryMist, price: 1400, category: 'Nic Salts', bestseller: false, relatedProducts: ['blueberry-pomegranate-pod-salt-nicotine-salt', 'banana-ice-pod-salt-nicotine-salt'] },
{ id: 1, slug: 'banana-ice-pod-salt-nicotine-salt', name: 'BANANA ICE – POD SALT NICOTINE SALT', sku: null, image: bananaIce, price: 1400, category: 'Nic Salts', bestseller: false, relatedProducts: ['blueberry-pomegranate-pod-salt-nicotine-salt', 'blueberry-mist-pod-salt-nicotine-salt'] }
];
