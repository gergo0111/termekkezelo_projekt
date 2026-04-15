import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { NestExpressApplication } from '@nestjs/platform-express';
import path from 'node:path';
import { ValidationPipe } from '@nestjs/common';
import * as fs from 'node:fs';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(
    AppModule,
  );

  app.enableCors({
    origin: '*',
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    preflightContinue: false,
    optionsSuccessStatus: 204,
  });

  app.useGlobalPipes(new ValidationPipe());

  app.useStaticAssets(path.join(__dirname, '..', '..', 'public'));
  app.setBaseViewsDir(path.join(__dirname, '..', '..', 'views'));

  app.setViewEngine('ejs');

  await app.init();
  try {
    const config = new DocumentBuilder()
      .setTitle('Termek API')
      .setDescription('Termekkezelo API dokumentáció')
      .setVersion('1.0')
      .addTag('termek')
      .build();

    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup('api', app, document);

    try {
      const swaggerOut = path.join(__dirname, '..', '..', 'public', 'swagger.json');
      fs.mkdirSync(path.dirname(swaggerOut), { recursive: true });
      fs.writeFileSync(swaggerOut, JSON.stringify(document, null, 2), { encoding: 'utf8' });
    } catch (err) {
      console.warn('Could not write swagger.json:', err?.message ?? err);
    }
  } catch (err) {
    console.warn('Skipping runtime @nestjs/swagger setup:', err?.message ?? err);
  }

  await app.listen(process.env.PORT ?? 3000);
}
void bootstrap();
