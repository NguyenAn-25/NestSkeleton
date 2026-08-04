import { createUserSchema, updateUserSchema, userResponseSchema } from "@/auth_module/schemas/ExampleSchema";
import z from "zod";

export type CreateUser = z.infer<typeof createUserSchema>;
export type UpdateUser = z.infer<typeof updateUserSchema>;
export type UserResponse = z.infer<typeof userResponseSchema>;