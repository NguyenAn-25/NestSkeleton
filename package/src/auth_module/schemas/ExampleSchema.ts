import { z } from "zod";

export const userResponseSchema = z.object({
  username: z.string().min(3, "Tên đăng nhập phải có ít nhất 3 ký tự"),
});

export const createUserSchema = z.object({
  username: z.string().min(3, "Tên đăng nhập phải có ít nhất 3 ký tự"),
  password: z.string().min(6, "Mật khẩu phải có ít nhất 6 ký tự"),
});

export const updateUserSchema = z.object({
    oldPassword: z
      .string()
      .min(6, "Mật khẩu cũ phải có ít nhất 6 ký tự"),

    newPassword: z
      .string()
      .min(6, "Mật khẩu mới phải có ít nhất 6 ký tự"),

    confirmPassword: z
      .string()
      .min(6, "Mật khẩu xác nhận phải có ít nhất 6 ký tự"),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Mật khẩu xác nhận không khớp",
    path: ["confirmPassword"],
  });