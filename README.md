# FSW E-Commerce 🛍️

E-commerce platform built with Next.js 16 and React 19. Complete solution for online shopping with authentication, cart management, payment processing, and order tracking.

## Features

- **Authentication**: Email/password and Google OAuth via Better Auth
- **Shopping Cart**: Persistent cart with quantity management
- **Payments**: Stripe integration with webhook support
- **Address Management**: Multiple shipping addresses per user
- **Product Search**: Real-time product search
- **Order Tracking**: Purchase history and status management
- **Product Variants**: Products with color variants and images
- **Categories**: Organized product catalog by categories


## Tech Stack

**Frontend:**

- Next.js 16 (App Router)
- React 19
- TailwindCSS 4
- Radix UI
- React Hook Form + Zod
- React Query (TanStack Query)

**Backend:**

- Next.js Server Actions & API Routes
- Drizzle ORM
- PostgreSQL

**Integrations:**

- Stripe (payments)
- Better Auth (authentication)
- Sonner (notifications)
- Lucide React (icons)

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL database
- Stripe account (for payments)
- Google OAuth credentials (optional)

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd fsw-ecommerce
```

2. Install dependencies:

```bash
npm install
```

3. Set up environment variables:

```bash
cp .env.example .env.local
```

Edit `.env.local` with your credentials:

```env
DATABASE_URL=postgresql://user:password@localhost:5432/fsw_ecommerce
NEXT_PUBLIC_APP_URL=http://localhost:3000
STRIPE_SECRET_KEY=sk_test_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
BETTER_AUTH_URL=http://localhost:3000
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
```

4. Run database migrations:

```bash
npx drizzle-kit migrate
```

5. Seed the database (optional):

```bash
npm run seed
```

6. Start development server:

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── api/               # API routes (auth, search, stripe webhook)
│   ├── authentication/    # Login/signup pages
│   ├── cart/             # Cart flow (identification, confirmation)
│   ├── checkout/         # Checkout success page
│   ├── my-orders/        # Order history
│   ├── category/         # Category pages
│   └── product-variant/  # Product detail pages
├── components/
│   ├── common/          # Shared components (navbar, footer, cart, etc)
│   └── ui/              # Base UI components (shadcn/ui)
├── actions/              # Server Actions
├── hooks/                # Custom React hooks
│   ├── mutations/        # Mutation hooks
│   └── queries/          # Query hooks
├── db/                   # Database schema and seed
├── lib/                  # Utilities and configs
├── contexts/             # React contexts
└── helpers/              # Helper functions
```

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run seed` - Seed database with sample data

## Authentication

Better Auth handles authentication with:

- Email/password registration and login
- Google OAuth (optional)
- Secure session management
- Protected routes

## Payments

Stripe integration includes:

- Checkout session creation
- Webhook handling for payment confirmation
- Automatic order status updates
- Payment method: Card

## Database Schema

- Users, Sessions, Accounts (Better Auth)
- Categories, Products, Product Variants
- Cart, Cart Items
- Orders, Order Items
- Shipping Addresses

## Deployment

### Vercel (Recommended)

1. Push code to Git repository
2. Import project in Vercel
3. Configure environment variables
4. Deploy

The application is optimized for Vercel's serverless platform.

## License

Private project maintained by [sebastianaugustolopes](https://github.com/sebastianaugustolopes).
