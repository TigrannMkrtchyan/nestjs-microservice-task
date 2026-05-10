import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { join } from 'path';
import { AppService } from './app.service';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'USER_SERVICE',
        transport: Transport.GRPC,
        options: {
          package: 'users',
          protoPath: join(__dirname, 'proto/users.proto'),
          url: process.env.PRODUCER_URL || 'localhost:50051',
        },
      },
    ]),
  ],
  providers: [AppService],
})
export class AppModule {}
