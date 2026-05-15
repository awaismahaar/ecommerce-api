import { NestFactory, Reflector } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';
import { ValidationPipe } from '@nestjs/common';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';
import { ResponseInterceptor } from './common/interceptors/response.interceptor';
import { TimingInterceptor } from './common/interceptors/timing.interceptor';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Get ConfigService
  const configService = app.get(ConfigService);

  const reflector = app.get(Reflector);

  app.useGlobalFilters(new HttpExceptionFilter());

  app.useGlobalInterceptors(
    new ResponseInterceptor(reflector),
    new TimingInterceptor(),
  );

  // Necessery for DTOs
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, //Removes extra fields not in DTO
      forbidNonWhitelisted: true, //Throws error instead of removing
      transform: true,
    }),
  );

  // global prefix
  app.setGlobalPrefix('api/v1');
  const port = configService.get<number>('PORT') || 3000;
  await app.listen(port);
}
bootstrap();
