import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { cors: true });
  app.setGlobalPrefix('api'); // ✅ gives final route /api/roster

  const config = new DocumentBuilder()
    .setTitle('Conduit API')
    .setDescription('RealWorld API with Roster feature')
    .setVersion('1.0')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('/docs', app, document);

  await app.listen(3000);
  console.log(`🚀  Server running on http://localhost:3000`);
}
bootstrap();