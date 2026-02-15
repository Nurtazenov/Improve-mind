import {
  Injectable,
  NotFoundException,
  ConflictException,
} from "@nestjs/common";
import { PrismaService } from "src/prisma.service";
import { UpdateDto } from "./dto/update.dto";
import { genSalt, hash } from "bcryptjs";

@Injectable()
export class UserService {
  constructor(private readonly prisma: PrismaService) {}

  async byId(id: string) {
    const user = await this.prisma.user.findUnique({ where: { id } });

    if (user) {
      return user;
    } else {
      throw new NotFoundException("Пользователь не найден");
    }
  }

  async updateProfile(id: string, data: UpdateDto) {
    const user = await this.prisma.user.findUnique({ where: { id } });
    if (!user) {
      throw new NotFoundException("Пользователь не найден");
    }

    if (data.email) {
      const isSameUser = await this.prisma.user.findUnique({
        where: { email: data.email },
      });
      if (isSameUser && String(isSameUser.id) !== String(id)) {
        throw new ConflictException("Email уже занят!");
      }
    }
    const updated = { ...user };

    if (data.password) {
      const salt = await genSalt(10);
      updated.password = await hash(data.password, salt);
    }

    if (typeof data.email !== "undefined") {
      updated.email = data.email;
    }

    if (typeof data.isAdmin !== "undefined") {
      updated.isAdmin = data.isAdmin;
    }

    const updatedUser = await this.prisma.user.update({
      where: { id },
      data: {
        ...(typeof data.email !== "undefined" ? { email: data.email } : {}),
        ...(typeof data.password !== "undefined"
          ? { password: updated.password }
          : {}),
        ...(typeof data.isAdmin !== "undefined"
          ? { isAdmin: data.isAdmin }
          : {}),
      },
    });

    return updatedUser;
  }

  async getCount() {
    // Prisma возвращает число напрямую
    const count = await this.prisma.user.count();
    return count;
  }

  async getAll(searchTerm?: string) {
    const where: any = {};

    if (searchTerm) {
      where.or = [
        {
          email: { contains: searchTerm, mode: "insensitive" },
        },
      ];
    }

    return this.prisma.user.findMany({
      where,
      select: {
        id: true,
        email: true,
        createdAt: true,
        isAdmin: true,
      },
      orderBy: { createdAt: "desc" },
    });
  }

  async delete(id: string) {
    const user = await this.prisma.user.findUnique({ where: { id } });
    if (!user) {
      throw new NotFoundException("Пользователь не найден");
    }
    return this.prisma.user.delete({ where: { id } });
  }
}
