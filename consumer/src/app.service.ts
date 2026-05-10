import {
  Inject,
  Injectable,
  Logger,
  OnApplicationBootstrap,
} from '@nestjs/common';
import { ClientGrpc } from '@nestjs/microservices';
import { Observable, firstValueFrom } from 'rxjs';

interface User {
  id: number;
  name: string;
  age: number;
}

interface UserList {
  users: User[];
}

interface UserServiceClient {
  getFilteredUsers(data: Record<string, never>): Observable<UserList>;
}

@Injectable()
export class AppService implements OnApplicationBootstrap {
  private readonly logger = new Logger(AppService.name);
  private userService: UserServiceClient;

  constructor(@Inject('USER_SERVICE') private readonly client: ClientGrpc) {}

  onApplicationBootstrap() {
    this.userService = this.client.getService<UserServiceClient>('UserService');
    this.fetchFilteredUsers();
  }

  private async fetchFilteredUsers(
    attempt = 1,
    maxAttempts = 5,
  ): Promise<void> {
    try {
      const result = await firstValueFrom(this.userService.getFilteredUsers({}));
      console.log(result)
    } catch (err) {
      if (attempt < maxAttempts) {
        this.logger.warn(
          `Attempt ${attempt} failed, retrying in 2s... (${err.message})`,
        );
        await new Promise((resolve) => setTimeout(resolve, 2000));
        return this.fetchFilteredUsers(attempt + 1, maxAttempts);
      }
      this.logger.error(
        'Failed to fetch filtered users after all retries:',
        err.message,
      );
    }
  }
}
