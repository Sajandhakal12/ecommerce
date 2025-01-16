export interface IFaq {
  id: number;
  question: string;
  answer: string;
}

export interface IFaqUpdate {
  question?: string;
  answer?: string;
}
