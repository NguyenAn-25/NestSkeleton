import { createZodDto, ZodDto } from "nestjs-zod";
import { updateUserSchema } from '@NguyenAn-25/shared-types';

export class UpdateUserDto extends createZodDto(updateUserSchema) {}