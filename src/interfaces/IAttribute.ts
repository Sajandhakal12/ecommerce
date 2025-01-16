export interface IAttribute {
  id: number;
  name: string;
  code: string;
  type: AttributeType;
  isRequired: boolean;
  isFilterable: boolean;
  isPublished: boolean;
  options: string[];
}

export interface IAttributeUpdate {
  name?: string;
  code?: string;
  type?: AttributeType;
  isRequired?: boolean;
  isFilterable?: boolean;
  isPublished?: boolean;
  options?: string[];
}

export enum AttributeType {
  SELECT = 'select',
  TEXT = 'text',
  MULTISELECT = 'multiSelect',
  TEXTAREA = 'textArea',
}
