import { ICategory } from './ICategory';
import { IMenu } from './IMenuItem';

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
  menus: IMenu[];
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
  menus?: IMenu[];
  image?: string;
}
