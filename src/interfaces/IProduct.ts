import { ICategory } from './ICategory';

export interface IProduct {
  id: number;
  name: string;
  price: number;
  description: string;
  quantity: number;
  slug: string;
  brand: number;
  category: ICategory[];
  gallery: string[];
  image: string;
}

export interface IProductUpdate {
  name?: string;
  price?: number;
  description?: string;
  quantity?: number;
  slug?: string;
  brand?: number;
  category?: ICategory[];
  gallery?: string[];
  image?: string;
}
