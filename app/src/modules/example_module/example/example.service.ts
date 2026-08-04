import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { CreateUserDto } from './dto/create.example.dto';
import { UserResponse } from '@NguyenAn-25/shared-types';

interface UserEntityMock {
  id?: number;
  username: string;
  password: string;
}

@Injectable()
export class UsersService {
  private users: UserEntityMock[] = [
    {
      id: 1,
      username: 'an.nguyen@example.com',
      password: '$2b$10$xyz123hashedpassword...', // Password đã hash
    },
    {
      id: 2,
      username: 'tech.lead@example.com',
      password: '$2b$10$abc456hashedpassword...',
    },
  ];

  async findAll(): Promise<UserResponse[]> {
    return this.users.map((user) => this.toResponseDto(user));
  }

  // --- 3. Lấy User theo ID ---
  async findById(id: number): Promise<UserResponse> {
    const user = this.users.find((u) => u.id === id);
    if (!user) {
      throw new NotFoundException(`Không tìm thấy user với ID: ${id}`);
    }

    return this.toResponseDto(user);
  }

  async create(dto: CreateUserDto): Promise<UserResponse> {
    const existingUser = this.users.find((u) => u.username === dto.username);
    if (existingUser) {
      throw new ConflictException('username này đã tồn tại!');
    }

    const newUser: UserEntityMock = {
      username: dto.username,
      password: `hashed_${dto.password}`
    };

    this.users.push(newUser);

    return this.toResponseDto(newUser);
  }

  private toResponseDto(user: UserEntityMock): UserResponse {
    return {
      username: user.username,
    };
  }
}