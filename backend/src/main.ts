import { existsSync } from 'node:fs';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { crearValidationPipe } from './validacion.pipe';

async function bootstrap() {
  if (existsSync('.env')) process.loadEnvFile('.env');
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api');
  app.useGlobalPipes(crearValidationPipe());
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
