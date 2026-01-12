import { Test, TestingModule } from '@nestjs/testing';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';

describe('UsersService', () => {
  let service: UsersService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UsersService],
    }).compile();

    service = module.get<UsersService>(UsersService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create a user', () => {
    const userRequest: CreateUserDto = {
      email: 'email',
      name: 'name',
      password: 'password',
    };
    const user = service.create(userRequest);
    expect(user).toEqual({ id: 1, email: 'email', name: 'name' });
  });
});
