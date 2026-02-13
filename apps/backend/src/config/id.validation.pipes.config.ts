import {
  ArgumentMetadata,
  BadRequestException,
  PipeTransform,
} from "@nestjs/common";

export class IdValidationPipe implements PipeTransform {
  transform(val: string, meta: ArgumentMetadata) {
    if (meta.type !== "param") return val;
    if (typeof val !== "string" || val.trim().length === 0) {
      throw new BadRequestException("Invalid format Id");
    }

    return val;
  }
}
