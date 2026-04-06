// apps/backend/src/main.ts
import { NestFactory } from '@nestjs/core';
import { ValidationPipe, Logger } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import helmet from 'helmet';
import * as cookieParser from 'cookie-parser';
import * as compression from 'compression';
import { AppModule } from './app.module';

async function bootstrap() {
  const logger = new Logger('Bootstrap');
  const app = await NestFactory.create(AppModule, {
    logger: ['error', 'warn', 'log', 'debug'],
  });

  // ─── Security ──────────────────────────────────────────
  app.use(helmet({
    contentSecurityPolicy: false, // Shopify embedded app needs this
  }));
  app.use(cookieParser());
  app.use(compression());

  // ─── CORS ──────────────────────────────────────────────
  app.enableCors({
    origin: [
      process.env.FRONTEND_URL || 'http://localhost:3000',
      /\.myshopify\.com$/,
    ],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  });

  // ─── Global Validation Pipe ────────────────────────────
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,          // Strip unknown fields
      forbidNonWhitelisted: true,
      transform: true,          // Auto-transform types
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  // ─── API Prefix ────────────────────────────────────────
  app.setGlobalPrefix('api', {
    exclude: [
      '/health',
      '/auth/install',
      '/auth/callback',
      '/webhooks/(.*)',
      '/whatsapp/webhook',
    ],
  });

  // ─── Swagger Docs ──────────────────────────────────────
  if (process.env.NODE_ENV !== 'production') {
    const config = new DocumentBuilder()
      .setTitle('Shopify WhatsApp App API')
      .setDescription('WhatsApp Order Automation for Shopify')
      .setVersion('1.0')
      .addBearerAuth()
      .addTag('auth', 'Shopify OAuth')
      .addTag('orders', 'Order management')
      .addTag('whatsapp', 'WhatsApp messaging')
      .addTag('settings', 'Tenant settings')
      .addTag('analytics', 'Analytics & reports')
      .build();

    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup('docs', app, document, {
      swaggerOptions: { persistAuthorization: true },
    });

    logger.log(`📖 Swagger docs at http://localhost:${process.env.APP_PORT || 3001}/docs`);
  }

  // ─── Start ─────────────────────────────────────────────
  const port = process.env.APP_PORT || 3001;
  await app.listen(port);

  logger.log(`🚀 Backend running on http://localhost:${port}`);
  logger.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
}

bootstrap();
