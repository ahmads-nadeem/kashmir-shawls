import type { Product } from '@/types/product';

const shawlImage = 'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&w=900&q=85';
const shirtImage = 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=900&q=85';

export const demoShawls: Product[] = [
  { id: 'demo-shawl-1', title: 'Kashmiri Paisley Shawl', description: 'A soft woven shawl finished with classic paisley details. Its graceful pattern and easy drape make it a versatile layer for everyday wear and special gatherings.', details: 'A timeless paisley design brings traditional character to this elegant shawl. Choose from the available colours to find the look that suits your wardrobe. Colour availability is based on current stock.', category: 'Shawls', fabric: 'Velvet', imageUrl: shawlImage, price: 4500, stock: 18, badge: 'Bestseller', colors: [{ name: 'Ivory', hex: '#e9dfcc', stock: 7 }, { name: 'Maroon', hex: '#722838', stock: 5 }, { name: 'Midnight Blue', hex: '#283b59', stock: 6 }, { name: 'Sage', hex: '#9ca58b', stock: 0 }] },
  { id: 'demo-shawl-2', title: 'Heritage Garden Wrap', description: 'A graceful wrap featuring a floral pattern in warm, elegant colours. Style it over a simple outfit for a considered finish.', details: 'Inspired by garden motifs, this wrap pairs a decorative floral look with a versatile shape. Select an in-stock colour to see its availability and add it to your cart.', category: 'Shawls', fabric: 'Moon Light Silk', imageUrl: shawlImage, price: 5200, stock: 6, colors: [{ name: 'Ivory', hex: '#e9dfcc', stock: 2 }, { name: 'Maroon', hex: '#722838', stock: 4 }, { name: 'Sage', hex: '#9ca58b', stock: 0 }] },
  { id: 'demo-shawl-3', title: 'Winter Pashmina Feel', description: 'A cosy everyday layer with a graceful drape.', category: 'Shawls', fabric: 'Pashmina', imageUrl: shawlImage, price: 3900, stock: 24 },
  { id: 'demo-shawl-4', title: 'Royal Motif Shawl', description: 'A statement piece inspired by Kashmiri craft.', category: 'Shawls', fabric: 'Wool', imageUrl: shawlImage, price: 6100, stock: 0, salePrice: 5500, badge: 'Sale' },
];

export const demoShirts: Product[] = [
  { id: 'demo-shirt-1', title: 'Ivory Embroidered Shirt', description: 'A light, graceful shirt with delicate detailing.', category: 'Shirts', imageUrl: shirtImage, price: 3200, stock: 12, badge: 'New' },
  { id: 'demo-shirt-2', title: 'Rose Garden Kurta', description: 'Easy everyday comfort with a floral touch.', category: 'Shirts', imageUrl: shirtImage, price: 2900, stock: 9 },
  { id: 'demo-shirt-3', title: 'Classic Kashmiri Kurta', description: 'A timeless cut for gatherings and daily wear.', category: 'Shirts', imageUrl: shirtImage, price: 3500, stock: 14 },
  { id: 'demo-shirt-4', title: 'Midnight Blue Shirt', description: 'A versatile favourite with refined details.', category: 'Shirts', imageUrl: shirtImage, price: 3100, stock: 7 },
];

export const demoSuits: Product[] = [
  { id: 'demo-suit-1', title: 'Ivory Embroidered 3-Piece Suit', description: 'A graceful three-piece suit with delicate embroidery for special gatherings.', category: 'Ladies Suits', imageUrl: shirtImage, price: 7800, stock: 8, badge: 'New' },
  { id: 'demo-suit-2', title: 'Rose Garden Lawn Suit', description: 'A light and colourful lawn suit made for comfortable everyday elegance.', category: 'Ladies Suits', imageUrl: shirtImage, price: 6200, stock: 11 },
  { id: 'demo-suit-3', title: 'Classic Kashmiri Suit', description: 'Traditional inspired detailing meets a timeless silhouette.', category: 'Ladies Suits', imageUrl: shirtImage, price: 8900, stock: 5, badge: 'Bestseller' },
  { id: 'demo-suit-4', title: 'Midnight Formal Suit', description: 'A refined occasion suit with rich colour and thoughtful details.', category: 'Ladies Suits', imageUrl: shirtImage, price: 9500, stock: 4 },
];

export const demoProducts = [...demoShawls, ...demoShirts, ...demoSuits];
