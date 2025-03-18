import { ICartItem } from './ICartItem';

export interface ICart {
  id: number;
  user: number;
  items: ICartItem[];
  totalPrice: number;
}

export interface ICartCreate {
  user: number;
  quantity: number;
  product: number;
  variation: Record<string, any>;
}

export interface ICartUpdate {
  quantity: number;
  variation: Record<string, any>;
}
