import { createZodDto, ZodDto } from "nestjs-zod";
import { userSchema } from '@NguyenAn-25/shared-types';

export class CreateUserDto extends createZodDto(userSchema) {}