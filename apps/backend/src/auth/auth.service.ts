import { Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { PrismaService } from "src/prisma.service";
import { AuthDto } from "./dto/auth.dto";
import { hash, genSalt, compare } from "bcryptjs";
import { RefreshTokenDto } from "./dto/refreshToken.dto";
import { IUser } from "src/types/user.interface";
@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
  ) {}

  async login({ email, password }: AuthDto) {
    const user = await this.validateUser(email, password);

    const tokens = await this.issueTokenPair(String(user.id));

    return {
      user: this.returnUserFields(user),
      ...tokens,
    };
  }

  async register({ email, password }: AuthDto) {
    const salt = await genSalt(10);
    const hashed = await hash(password, salt);

    const user = await this.prisma.user.create({
      data: {
        email,
        password: hashed,
      },
    });

    const tokens = await this.issueTokenPair(String(user.id));

    return {
      user: this.returnUserFields(user),
      ...tokens,
    };
  }

  async getNewTokens({ refreshToken }: RefreshTokenDto) {
    if (!refreshToken) throw new UnauthorizedException("Пожалуйста зайдите!");

    const result = await this.jwtService.verifyAsync(refreshToken);

    if (!result)
      throw new UnauthorizedException(
        "Недействительный токен или срок действия которого истек",
      );

    const user = await this.prisma.user.findUnique({
      where: { id: result._id },
    });

    if (!user) throw new UnauthorizedException("User not found");

    const tokens = await this.issueTokenPair(String(user.id));

    return {
      user: this.returnUserFields(user),
      ...tokens,
    };
  }

  async findByEmail(email: string) {
    return this.prisma.user.findUnique({ where: { email } });
  }

  async validateUser(email: string, password: string): Promise<IUser> {
    const user = await this.findByEmail(email);
    if (!user) throw new UnauthorizedException("User not found");

    const isValidPassword = await compare(password, user.password);
    if (!isValidPassword) throw new UnauthorizedException("Invalid password");

    return user;
  }

  async issueTokenPair(userId: string) {
    const data = { _id: userId };

    const refreshToken = await this.jwtService.signAsync(data, {
      expiresIn: "15d",
    });

    const accessToken = await this.jwtService.signAsync(data, {
      expiresIn: "1h",
    });

    return { refreshToken, accessToken };
  }

  returnUserFields(user: IUser) {
    return {
      _id: user.id,
      email: user.email,
      isAdmin: user.isAdmin,
    };
  }
}
