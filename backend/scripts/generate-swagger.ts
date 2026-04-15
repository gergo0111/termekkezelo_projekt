import { NestFactory } from '@nestjs/core';
import { AppModule } from '../src/app.module';
import { NestExpressApplication } from '@nestjs/platform-express';
import path from 'node:path';
import * as fs from 'node:fs';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

async function generate() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule, { logger: false });

  const config = new DocumentBuilder()
    .setTitle('Termek API')
    .setDescription('Termekkezelo API dokumentáció')
    .setVersion('1.0')
    .addTag('termek')
    .build();

  const document = SwaggerModule.createDocument(app, config);

  const swaggerOut = path.join(__dirname, '..', 'public', 'swagger.json');
  fs.mkdirSync(path.dirname(swaggerOut), { recursive: true });
  fs.writeFileSync(swaggerOut, JSON.stringify(document, null, 2), { encoding: 'utf8' });

  await app.close();
  console.log('Wrote', swaggerOut);
}

void generate();
