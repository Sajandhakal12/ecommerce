export interface IPrivacyPolicy {
  id: number;
  title: string;
  content: string;
}

export interface IPrivacyPolicyUpdate {
  title?: string;
  content?: string;
}
