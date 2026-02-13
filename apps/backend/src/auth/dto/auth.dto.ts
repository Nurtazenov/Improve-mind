import { IsString, MinLength } from "class-validator";

export class AuthDto {
  @IsString()
  email!: string;

  @MinLength(6, { message: "Пароль не должен быть менее 6" })
  @IsString()
  password!: string;
}
