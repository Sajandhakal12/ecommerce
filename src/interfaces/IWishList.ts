import { IProduct } from './IProduct';
import { IUser } from './IUser';

export interface IWishList {
  id: number;
  user: IUser;
  product: IProduct;
}

export interface IWishListUpdate {
  user?: IUser;
  product?: IProduct;
}
