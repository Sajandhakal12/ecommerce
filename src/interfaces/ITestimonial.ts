export interface ITestimonial {
  id: number;
  content: string;
  author: string;
  position: string;
  company: string;
  isPublished: boolean;
}

export interface ITestimonialUpdate {
  content?: string;
  author?: string;
  position?: string;
  company?: string;
  isPublished?: boolean;
}
