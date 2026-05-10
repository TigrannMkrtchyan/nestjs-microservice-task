import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { UsersService } from './users.service';

@Controller()
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @GrpcMethod('UserService', 'GetFilteredUsers')
  getFilteredUsers(_data: Record<string, never>): { users: object[] } {
    const users = this.usersService.getFilteredUsers();
    return { users };
  }
}
