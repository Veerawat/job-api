import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';

type User = { id: number; email: string; name: string };

@Injectable()
export class UsersService {
  private idSeq = 1;
  private users: User[] = [];

  create(dto: CreateUserDto): User {
    const user: User = { id: this.idSeq++, email: dto.email, name: dto.name };
    this.users.push(user);
    return user;
  }

  findAll(): User[] {
    return this.users;
  }
}
