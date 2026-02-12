/* eslint-disable @typescript-eslint/no-unsafe-return */
import { UseGuards } from "@nestjs/common/decorators/core/use-guards.decorator";
import { OnlyAdminGuard } from "./guards/admin.guard";
import { JwtAuthGuard } from "./guards/jwt.guard";
import { applyDecorators } from "@nestjs/common/decorators/core/apply-decorators";

export function Auth(role = "user") {
  return applyDecorators(
    role === "admin"
      ? UseGuards(JwtAuthGuard, OnlyAdminGuard)
      : UseGuards(JwtAuthGuard),
  );
}
