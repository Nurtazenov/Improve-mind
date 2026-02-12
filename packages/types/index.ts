export interface IUser {
    id:string,
    email: string,
    name:string
    password:string,
    money:number,
    role:TypeRole
}
export type TypeRole = "admin" | "user" | undefined
