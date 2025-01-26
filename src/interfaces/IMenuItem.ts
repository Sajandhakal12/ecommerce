export interface IMenu {
  id: number;
  title: string;
  link: string;
  parent?: IMenu;
  children?: IMenu[];
  order?: number;
}

export interface IMenuUpdate {
  title?: string;
  link?: string;
  parent?: IMenu;
  children?: IMenu[];
  order?: number;
}
