import { NestFactory } from '@nestjs/core';
import { ResverationsModule } from './resverations.module';
import { ValidationPipe } from '@nestjs/common';
import {Logger} from 'nestjs-pino';

async function bootstrap() {
  const app = await NestFactory.create(ResverationsModule);
  app.useGlobalPipes(new ValidationPipe({whitelist: true}));
  app.useLogger(app.get(Logger));
  await app.listen(process.env.port ?? 3000);
}
bootstrap();
