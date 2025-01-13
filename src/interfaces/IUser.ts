export interface IUser {
  id: number;
  name: string;
  email: string;
  password: string;
  tempPassword: string;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date;
  isDeleted: boolean;
  hashPassword(): Promise<void>;
  loadTempPassword(): void;
}

export interface IUserUpdate {
  name?: string;
  email?: string;
  password?: string;
  isEmailVerified?: boolean;
}
