export interface ICartItem {
  id: number;
  cart: number;
  product: number;
  quantity: number;
  price: number;
  total: number;
}

export interface ICartItemUpdate {
  quantity: number;
}
