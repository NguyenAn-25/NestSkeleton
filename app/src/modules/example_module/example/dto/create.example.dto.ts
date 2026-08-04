import { createZodDto, ZodDto } from "nestjs-zod";
import { createUserSchema } from '@NguyenAn-25/shared-types';

export class CreateUserDto extends createZodDto(createUserSchema) {}