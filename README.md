# 🛍️ Shopify WhatsApp Order Automation App

A production-ready Shopify Public App that automates customer communication via WhatsApp Cloud API.

## ✨ Features
- ✅ WhatsApp order confirmation (YES/NO buttons)
- 📦 Fulfillment & dispatch notifications
- 🔔 Inventory low-stock alerts
- 🏷️ Automatic customer tagging
- 🎟️ Discount coupon generation
- 📊 Analytics dashboard
- 🏢 Multi-tenant (one app, many stores)

## 🧱 Tech Stack
| Layer | Technology |
|-------|-----------|
| Backend | NestJS + Node.js |
| Frontend | Next.js + Shopify Polaris |
| Database | PostgreSQL + Prisma ORM |
| Queue | Redis + BullMQ |
| Messaging | WhatsApp Cloud API |

## 🚀 Quick Start

### 1. Clone & Install
```bash
git clone https://github.com/YOUR_USERNAME/shopify-whatsapp-app.git
cd shopify-whatsapp-app
npm install
```

### 2. Environment Setup
```bash
cp .env.example .env
# Fill in your values in .env
```

### 3. Start Databases
```bash
npm run docker:up
# With dev UI tools (pgAdmin + Redis Commander):
docker-compose --profile dev up -d
```

### 4. Run Migrations & Seed
```bash
npm run db:migrate
npm run db:generate
npm run db:seed
```

### 5. Start Development
```bash
npm run dev
```

- Backend: http://localhost:3001
- Frontend: http://localhost:3000
- API Docs: http://localhost:3001/docs
- pgAdmin: http://localhost:5050
- Redis UI: http://localhost:8081

## 📁 Project Structure
```
shopify-whatsapp-app/
├── apps/
│   ├── backend/        # NestJS API
│   └── frontend/       # Next.js + Polaris
├── prisma/             # Database schema
├── scripts/            # DB init scripts
├── docker-compose.yml
└── .env.example
```

## 🔑 Required Credentials

### Shopify
1. Create app at https://partners.shopify.com
2. Set redirect URL to `https://YOUR_DOMAIN/auth/callback`
3. Copy Client ID & Secret to `.env`

### WhatsApp Cloud API
1. Create app at https://developers.facebook.com
2. Add WhatsApp product
3. Get Phone Number ID & Bearer Token
4. Set webhook URL to `https://YOUR_DOMAIN/whatsapp/webhook`

## 📖 Development Phases
- [x] Phase 1: Monorepo + Database + Docker
- [ ] Phase 2: Shopify OAuth
- [ ] Phase 3: Webhook Handlers
- [ ] Phase 4: WhatsApp Integration
- [ ] Phase 5: YES/NO Reply Handler
- [ ] Phase 6: Queue & Reminders
- [ ] Phase 7: Next.js Dashboard
- [ ] Phase 8: Fulfillment & Inventory
- [ ] Phase 9: Billing
- [ ] Phase 10: App Store Submission
