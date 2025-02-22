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
}

export interface ICartUpdate {
  quantity: number;
}
