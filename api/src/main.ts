import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api');                          // routes -> /api/...
  app.enableCors({ origin: 'http://localhost:5173' }); // let Vite call us
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
  await app.listen(3001);
  console.log('API running on http://localhost:3001/api');
}
bootstrap();
