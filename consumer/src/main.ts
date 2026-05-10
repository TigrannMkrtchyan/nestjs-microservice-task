import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    logger: ['error', 'warn', 'log'],
  });
  const PORT = process.env.PORT ?? 3000
  await app.listen(PORT);
  console.log(`Consumer service is running on port ${PORT}`);
}

bootstrap();
