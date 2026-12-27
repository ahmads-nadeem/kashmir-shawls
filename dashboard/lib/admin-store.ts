import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

export type Product = { id: string; name: string; category: string; price: number; stock: number; status: 'In stock' | 'Low stock' | 'Out of stock'; tone: string; initials: string };
export type Order = { id: string; customer: string; initials: string; item: string; date: string; total: number; status: 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled' };
const initialProducts: Product[] = [
  { id: 'KS-1048', name: 'Kashmiri Pashmina Shawl', category: 'Shawls', price: 12400, stock: 18, status: 'In stock', tone: 'bg-[#e8ddd0] text-[#795e4d]', initials: 'PS' },
  { id: 'KS-1047', name: 'Embroidered Wool Shawl', category: 'Shawls', price: 8900, stock: 6, status: 'Low stock', tone: 'bg-[#e6d9db] text-[#793f4b]', initials: 'EW' },
  { id: 'KS-1046', name: 'Classic Lawn 3-Piece', category: 'Ladies suits', price: 6750, stock: 24, status: 'In stock', tone: 'bg-[#dfe5db] text-[#52624d]', initials: 'CL' },
  { id: 'KS-1045', name: 'Zari Heritage Shawl', category: 'Shawls', price: 15800, stock: 0, status: 'Out of stock', tone: 'bg-[#e8e1d2] text-[#7b6742]', initials: 'ZH' },
];
export const initialOrders: Order[] = [
  { id: '#KS-2084', customer: 'Ayesha Khan', initials: 'AK', item: 'Kashmiri Pashmina Shawl', date: 'Today, 10:42 am', total: 12400, status: 'Processing' },
  { id: '#KS-2083', customer: 'Sara Ahmed', initials: 'SA', item: 'Classic Lawn 3-Piece', date: 'Today, 9:18 am', total: 6750, status: 'Shipped' },
  { id: '#KS-2082', customer: 'Fatima Noor', initials: 'FN', item: 'Embroidered Wool Shawl', date: 'Yesterday', total: 8900, status: 'Delivered' },
  { id: '#KS-2081', customer: 'Mariam Ali', initials: 'MA', item: 'Zari Heritage Shawl', date: 'Yesterday', total: 15800, status: 'Processing' },
];
type Store = { products: Product[]; orders: Order[] };
const file = path.join(process.cwd(), 'data', 'admin-store.json');
let queue: Promise<unknown> = Promise.resolve();
async function read(): Promise<Store> {
  try { return JSON.parse(await readFile(file, 'utf8')) as Store; }
  catch { const store = { products: initialProducts, orders: initialOrders }; await write(store); return store; }
}
async function write(store: Store) { await mkdir(path.dirname(file), { recursive: true }); await writeFile(file, JSON.stringify(store, null, 2)); }
export async function getStore() { return read(); }
export async function updateStore<T>(fn: (store: Store) => T): Promise<T> {
  const task = queue.then(async () => { const store = await read(); const result = fn(store); await write(store); return result; });
  queue = task.catch(() => undefined); return task;
}
