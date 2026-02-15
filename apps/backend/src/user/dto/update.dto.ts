import { IsEmail, IsString } from "class-validator";

export class UpdateDto {
  @IsEmail()
  email?: string | undefined;

  @IsString()
  password?: string;

  isAdmin?: boolean;
}
