export interface IToken {
  id: number;
  token: string;
  user: number;
  type: string;
  expires: Date;
  blacklisted: boolean;
}
