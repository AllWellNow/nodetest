import { Role } from '@prisma/client';

export class UserResponseDto {
  id: string;
  email: string;
  name: string;
  role: Role;
  bio: string | null;
  createdAt: Date;
  updatedAt: Date;
}
