export interface Product {
  _id: string;
  name: string;
  code: string;
  price: number;
  category: string;
  createdAt: string;
  updatedAt: string;
}

export type ProductInput = Omit<Product, '_id' | 'createdAt' | 'updatedAt'>;
