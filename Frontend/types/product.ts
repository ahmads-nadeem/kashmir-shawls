export type Product = {
  id: string | number;
  title: string;
  description: string;
  details?: string;
  category?: string;
  fabric?: string;
  imageUrl: string;
  price: number;
  salePrice?: number | null;
  previousPrice?: number | null;
  currency?: string;
  badge?: string | null;
  stock?: number;
  colors?: ProductColor[];
};

export type ProductColor = { name: string; hex: string; stock: number; imageUrl?: string };
