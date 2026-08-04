import { z } from "zod";

export const userSchema = z.object({
  username: z.string().min(3, "Tên đăng nhập phải có ít nhất 3 ký tự"),
  email: z.email("Email không hợp lệ"),
  age: z.number().min(18, "Phải từ 18 tuổi trở lên").optional(), // Có thể có hoặc không
  role: z.enum(["admin", "user"]).default("user"), // Chỉ nhận 'admin' hoặc 'user'
});