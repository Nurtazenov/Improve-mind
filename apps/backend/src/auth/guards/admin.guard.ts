import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { PrismaService } from "src/prisma.service";

@Injectable()
export class OnlyAdminGuard implements CanActivate {
  constructor(
    private reflector: Reflector,
    private prisma: PrismaService,
  ) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context
      .switchToHttp()
      .getRequest<{ user: PrismaService }>();

    const user = request.user;

    if (!user || !user.isAdmin) {
      throw new ForbiddenException("У вас нет прав!");
    }

    return true;
  }
}
