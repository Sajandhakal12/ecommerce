export interface IQuestion {
  id: number;
  question: string;
  customer: number;
  product: number;
  answer: string;
}

export interface IQuestionUpdate {
  question?: string;
  answer?: string;
}
