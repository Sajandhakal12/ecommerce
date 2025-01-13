export interface IProduct {
  id: number;
  title: string;
  price: number;
  description: string;
  quantity: number;
  slug: string;
  brand: string;
  category: number;
  sold: number;
  discount: number;
  images: string[];
  totalRatings: number;
  averageRating: number;
}
