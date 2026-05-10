import { Injectable } from '@nestjs/common';
import { readFileSync } from 'fs';
import { join } from 'path';

interface User {
  id: number;
  name: string;
  age: number;
}

@Injectable()
export class UsersService {
  getFilteredUsers(): User[] {
    const filePath = join(__dirname, '../data/users.json');
    const rawData = readFileSync(filePath, 'utf-8');
    const users: User[] = JSON.parse(rawData);
    return users.filter((user) => user.age > 18);
  }
}
