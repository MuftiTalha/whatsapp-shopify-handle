// apps/backend/src/prisma/seed.ts
import { PrismaClient, MessageType } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // ─── Create a dev tenant ───────────────────────────────
  const tenant = await prisma.tenant.upsert({
    where: { shopDomain: 'dev-store.myshopify.com' },
    update: {},
    create: {
      shopDomain: 'dev-store.myshopify.com',
      shopifyAccessToken: 'dev_token_replace_me',
      shopifyWebhookSecret: 'dev_webhook_secret',
      shopName: 'Dev Store',
      shopEmail: 'dev@example.com',
      waPhoneNumberId: null,
      waBearerToken: null,
      planId: 'pro',
    },
  });

  console.log(`✅ Tenant created: ${tenant.shopDomain}`);

  // ─── Default message templates ─────────────────────────
  const defaultTemplates = [
    {
      type: MessageType.ORDER_CONFIRMATION,
      name: 'order_confirmation_v1',
      bodyText:
        'Hi {{1}}! 👋\n\nThank you for your order *#{{2}}* from our store.\n\n📦 *Items:*\n{{3}}\n\n💰 *Total:* {{4}}\n\nPlease confirm your order by replying below. This helps us process it faster!',
      variableMap: { '1': 'customerName', '2': 'orderNumber', '3': 'itemsList', '4': 'totalPrice' },
    },
    {
      type: MessageType.ORDER_CONFIRMED_ACK,
      name: 'order_confirmed_ack_v1',
      bodyText:
        '✅ Great news, {{1}}!\n\nYour order *#{{2}}* has been confirmed. We are preparing it now and will notify you once it\'s dispatched.\n\nThank you for shopping with us! 🛍️',
      variableMap: { '1': 'customerName', '2': 'orderNumber' },
    },
    {
      type: MessageType.ORDER_REJECTED_ACK,
      name: 'order_rejected_ack_v1',
      bodyText:
        'Hi {{1}},\n\nWe\'ve received your cancellation for order *#{{2}}*. Your order has been cancelled and any payment will be refunded within 3-5 business days.\n\nIf this was a mistake, please contact us immediately. 💬',
      variableMap: { '1': 'customerName', '2': 'orderNumber' },
    },
    {
      type: MessageType.ORDER_REMINDER,
      name: 'order_reminder_v1',
      bodyText:
        '⏰ Reminder, {{1}}!\n\nYour order *#{{2}}* is still awaiting your confirmation.\n\n💰 *Total:* {{3}}\n\nPlease confirm or cancel using the buttons below. Orders not confirmed within 24 hours may be automatically cancelled.',
      variableMap: { '1': 'customerName', '2': 'orderNumber', '3': 'totalPrice' },
    },
    {
      type: MessageType.FULFILLMENT_NOTIFICATION,
      name: 'fulfillment_notification_v1',
      bodyText:
        '📦 Your order is ready, {{1}}!\n\nOrder *#{{2}}* has been fulfilled and is being prepared for dispatch.\n\nWe will send you tracking details once it\'s shipped. 🚚',
      variableMap: { '1': 'customerName', '2': 'orderNumber' },
    },
    {
      type: MessageType.DISPATCH_NOTIFICATION,
      name: 'dispatch_notification_v1',
      bodyText:
        '🚚 Order Dispatched, {{1}}!\n\nYour order *#{{2}}* is on its way!\n\n🔍 *Tracking:* {{3}}\n\nExpected delivery: {{4}}',
      variableMap: { '1': 'customerName', '2': 'orderNumber', '3': 'trackingUrl', '4': 'estimatedDelivery' },
    },
    {
      type: MessageType.DELIVERY_NOTIFICATION,
      name: 'delivery_notification_v1',
      bodyText:
        '🎉 Delivered, {{1}}!\n\nYour order *#{{2}}* has been delivered. We hope you love it!\n\nIf you have any issues, please reply to this message and our team will assist you. 💬\n\n⭐ Leave a review: {{3}}',
      variableMap: { '1': 'customerName', '2': 'orderNumber', '3': 'reviewUrl' },
    },
  ];

  for (const template of defaultTemplates) {
    await prisma.messageTemplate.upsert({
      where: {
        tenantId_type_language: {
          tenantId: tenant.id,
          type: template.type,
          language: 'en',
        },
      },
      update: { bodyText: template.bodyText },
      create: {
        tenantId: tenant.id,
        name: template.name,
        type: template.type,
        language: 'en',
        bodyText: template.bodyText,
        variableMap: template.variableMap,
        isActive: true,
      },
    });
    console.log(`✅ Template seeded: ${template.type}`);
  }

  console.log('\n✨ Seeding complete!');
  console.log(`\nDev tenant ID: ${tenant.id}`);
  console.log('Add this to your .env for testing:\nTEST_TENANT_ID=' + tenant.id);
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
