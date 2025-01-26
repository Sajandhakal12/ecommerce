export interface ITestimonial {
  id: number;
  content: string;
  author: string;
  position: string;
  company: string;
  published: boolean;
}

export interface ITestimonialUpdate {
  content?: string;
  author?: string;
  position?: string;
  company?: string;
  published?: boolean;
}
