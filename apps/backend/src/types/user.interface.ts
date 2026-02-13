export interface IUser {
  isAdmin: boolean;
  id: string;
  email: string;
  name: string;
  password: string;
  money: number;
  role: TypeRole;
}
export type TypeRole = "admin" | "user" | undefined;
