import { SchemaToDto } from "@/common/utils/TypeConverter";
import { userResponseSchema } from "@NguyenAn-25/shared-types";

export class UserResponseDto extends SchemaToDto(userResponseSchema){}