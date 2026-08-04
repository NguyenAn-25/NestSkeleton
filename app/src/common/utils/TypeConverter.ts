import { createZodDto, ZodDto } from "nestjs-zod";
import { ZodType } from "zod";

/**
 * Hàm tiện ích giúp chuyển đổi Zod Schema thành NestJS DTO
 */
export function SchemaToDto<T extends ZodType>(schema: T){
  return createZodDto(schema) as ZodDto<T>;
}