import { IOrder } from './IOrder';
import { IProduct } from './IProduct';
import { IUser } from './IUser';

export interface IReview {
  id: number;
  user: IUser;
  product: IProduct;
  order: IOrder;
  rating: number;
  comment: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface IReviewUpdate {
  rating?: number;
  comment?: string;
}
