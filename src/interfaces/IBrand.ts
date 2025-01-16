export interface IBrand {
  id: number;
  name: string;
  description: string;
  image: string;
  cover_image: string;
}

export interface IBrandUpdate {
  name?: string;
  description?: string;
  image?: string;
  cover_image?: string;
}
