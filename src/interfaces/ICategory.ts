import { IBrand } from './IBrand';

export interface ICategory {
  id: number;
  image: string;
  name: string;
  slug: string;
  details: string;
  iconName: string;
  type: string;
  parentCategory: ICategory;
  isPublished: boolean;
}

export interface ICategoryUpdate {
  image?: string;
  name?: string;
  slug?: string;
  details?: string;
  iconName?: string;
  type?: string;
  parentCategory?: number;
  isPublished?: boolean;
}
