import type { Product } from '@/types/product';

const shawlImage = 'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&w=900&q=85';
const shirtImage = 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=900&q=85';

export const demoShawls: Product[] = [
  { id: 'demo-shawl-1', title: 'Kashmiri Paisley Shawl', description: 'Soft woven shawl with classic paisley details.', imageUrl: shawlImage, price: 4500, badge: 'Bestseller' },
  { id: 'demo-shawl-2', title: 'Heritage Garden Wrap', description: 'A floral pattern in warm, elegant colours.', imageUrl: shawlImage, price: 5200 },
  { id: 'demo-shawl-3', title: 'Winter Pashmina Feel', description: 'A cosy everyday layer with a graceful drape.', imageUrl: shawlImage, price: 3900 },
  { id: 'demo-shawl-4', title: 'Royal Motif Shawl', description: 'A statement piece inspired by Kashmiri craft.', imageUrl: shawlImage, price: 6100, salePrice: 5500, badge: 'Sale' },
];

export const demoShirts: Product[] = [
  { id: 'demo-shirt-1', title: 'Ivory Embroidered Shirt', description: 'A light, graceful shirt with delicate detailing.', imageUrl: shirtImage, price: 3200, badge: 'New' },
  { id: 'demo-shirt-2', title: 'Rose Garden Kurta', description: 'Easy everyday comfort with a floral touch.', imageUrl: shirtImage, price: 2900 },
  { id: 'demo-shirt-3', title: 'Classic Kashmiri Kurta', description: 'A timeless cut for gatherings and daily wear.', imageUrl: shirtImage, price: 3500 },
  { id: 'demo-shirt-4', title: 'Midnight Blue Shirt', description: 'A versatile favourite with refined details.', imageUrl: shirtImage, price: 3100 },
];

export const demoProducts = [...demoShawls, ...demoShirts];
