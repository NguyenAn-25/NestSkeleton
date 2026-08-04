export interface Iser {
  id: string;
  email: string;
  fullName: string;
  role: 'ADMIN' | 'USER';
  createdAt: Date;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}
// export type UserResponse = ApiResponse<IUser>;

///////////

import { User } from "./types/ExampleType";
import {userSchema} from "@/schemas/ExampleSchema"
export {type User, userSchema}


