export type Product = {
  id: string | number;
  title: string;
  description: string;
  imageUrl: string;
  price: number;
  salePrice?: number | null;
  currency?: string;
  badge?: string | null;
  stock?: number;
};
