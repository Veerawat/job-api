// import { NestFactory } from '@nestjs/core';
// import { AppModule } from './app.module';

// async function bootstrap() {
//   const app = await NestFactory.create(AppModule);
//   await app.listen(process.env.PORT ?? 3000);
// }
// bootstrap();

import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // ตัด field แปลกๆ ออก
      forbidNonWhitelisted: true, // ถ้าส่ง field แปลกมา -> 400
      transform: true, // แปลง type ตาม DTO (เช่น string->number)
    }),
  );

  await app.listen(3000);
}
bootstrap();
