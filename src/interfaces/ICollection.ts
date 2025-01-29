import { Product } from 'src/entity';

export interface ICollection {
  id: number;
  name: string;
  description: string;
  order: number;
  image: string;
  products: Product[];
}

export interface ICollectionUpdate {
  name?: string;
  description?: string;
  order?: number;
  image?: string;
  products?: Product[];
}
