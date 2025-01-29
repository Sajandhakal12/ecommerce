import { Product } from 'src/entity';

export interface ICollection {
  id: number;
  name: string;
  description: string;
  image: string;
  products: Product[];
}
