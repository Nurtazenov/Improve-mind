export interface IUser {
  or: { email: { contains: string; mode: string } }[];
  isAdmin: boolean;
  id: string;
  email: string | undefined;
  name: string | null;
  password: string;
  money: number;
}
export type TypeRole = "admin" | "user" | undefined;

export type UserWhereInput = {
  or: { email: { contains: string; mode: string } }[];
  email?: { contains: string; mode?: "default" | "insensitive" };
  name?: { contains: string; mode?: "default" | "insensitive" };
  isAdmin?: boolean;
};
