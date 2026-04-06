// apps/backend/src/app.module.ts
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ThrottlerModule } from '@nestjs/throttler';
import { ScheduleModule } from '@nestjs/schedule';
import { BullModule } from '@nestjs/bullmq';

import { PrismaModule } from './modules/prisma/prisma.module';
import { AuthModule } from './modules/auth/auth.module';
import { ShopifyModule } from './modules/shopify/shopify.module';
import { WhatsAppModule } from './modules/whatsapp/whatsapp.module';
import { OrdersModule } from './modules/orders/orders.module';
import { TenantsModule } from './modules/tenants/tenants.module';
import { QueueModule } from './modules/queue/queue.module';
import { AnalyticsModule } from './modules/analytics/analytics.module';
import { TemplatesModule } from './modules/templates/templates.module';
import { HealthModule } from './modules/health/health.module';

@Module({
  imports: [
    // ─── Config (loads .env) ───────────────────────────
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env.local', '.env'],
    }),

    // ─── Rate Limiting ─────────────────────────────────
    ThrottlerModule.forRoot([
      { name: 'short', ttl: 1000, limit: 10 },
      { name: 'long', ttl: 60000, limit: 200 },
    ]),

    // ─── Cron Jobs ─────────────────────────────────────
    ScheduleModule.forRoot(),

    // ─── BullMQ with Redis ─────────────────────────────
    BullModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        connection: {
          host: config.get('REDIS_HOST', 'localhost'),
          port: config.get<number>('REDIS_PORT', 6379),
          password: config.get('REDIS_PASSWORD'),
          maxRetriesPerRequest: null,
        },
        defaultJobOptions: {
          attempts: 3,
          backoff: { type: 'exponential', delay: 5000 },
          removeOnComplete: { count: 200 },
          removeOnFail: { count: 500 },
        },
      }),
    }),

    // ─── Feature Modules ───────────────────────────────
    PrismaModule,
    HealthModule,
    AuthModule,
    TenantsModule,
    ShopifyModule,
    WhatsAppModule,
    OrdersModule,
    QueueModule,
    AnalyticsModule,
    TemplatesModule,
  ],
})
export class AppModule {}
