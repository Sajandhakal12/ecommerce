import { IBrand } from './IBrand';
import { ICategory } from './ICategory';

export interface IProduct {
  id: number;
  name: string;
  price: number;
  description: string;
  quantity: number;
  slug: string;
  brand: IBrand;
  category: ICategory[];
  gallery: string[];
  image: string;
}
