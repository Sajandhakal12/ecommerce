export interface IWishList {
  id: number;
  user: number;
  product: number;
}

export interface IWishListUpdate {
  user?: number;
  product?: number;
}
