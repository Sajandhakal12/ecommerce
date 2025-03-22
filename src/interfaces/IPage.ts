export interface IPage {
  id: number;
  title: string;
  content: string;
  slug: string;
}

export interface IPageUpdate {
  title?: string;
  content?: string;
  slug?: string;
}
