# 🎈 Balloon Shop

A full-stack monorepo for selling balloons and managing orders — built with Next.js, TypeScript, and Yarn Workspaces.

![TypeScript](https://img.shields.io/badge/TypeScript-97%25-3178c6?style=flat-square&logo=typescript&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)
![Yarn Workspaces](https://img.shields.io/badge/Yarn-Workspaces-2c8ebb?style=flat-square&logo=yarn&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-green?style=flat-square)

---

## 📦 Monorepo Structure

```
balloon-shop/
├── apps/
│   ├── storefront/        # 🏪 Customer-facing shop  (Next.js · port 3000)
│   └── admin/             # ⚙️  Order management panel (Next.js · port 3001)
├── packages/
│   ├── types/             # Shared TypeScript types   (@balloon/types)
│   ├── utils/             # Shared utility functions  (@balloon/utils)
│   └── ui/                # Shared React components   (@balloon/ui)
├── package.json           # Yarn Workspace root
└── tsconfig.json          # Root TypeScript config
```

---

## 🚀 Apps

### 🏪 Storefront — `apps/storefront` (port 3000)

The customer-facing balloon store. Features:

- Browse 8 balloon products — latex, foil, chrome, bubble
- Filter by material type
- Shopping cart with quantity controls
- Checkout flow with tax calculation
- Free shipping on orders over $50

### ⚙️ Admin Panel — `apps/admin` (port 3001)

Internal order management dashboard. Features:

- View all orders with live status badges
- Search orders by customer name, email, or order ID
- Filter orders by status
- Order detail view — items, shipping address, cost breakdown
- Advance order through the full lifecycle:

  ```
  Pending → Confirmed → Processing → Out for Delivery → Delivered
  ```

- Cancel or refund orders at any stage
- Revenue and order statistics at a glance

---

## 📚 Shared Packages

### `@balloon/types`

All TypeScript interfaces shared across apps:

| Type                              | Description                                                                                          |
| --------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `BalloonProduct`                  | Product with color, material, stock, price                                                           |
| `Order`                           | Full order with items, address, status, totals                                                       |
| `OrderStatus`                     | `pending` · `confirmed` · `processing` · `out_for_delivery` · `delivered` · `cancelled` · `refunded` |
| `Cart` / `CartItem`               | Cart state with product references                                                                   |
| `Customer`                        | Customer profile with shipping address                                                               |
| `ApiResponse<T>`                  | Generic API response wrapper                                                                         |
| `PaginatedResponse<T>`            | Paginated list response                                                                              |
| `ProductFilters` / `OrderFilters` | Filter query types                                                                                   |

### `@balloon/utils`

Pure utility functions with no side effects:

```ts
formatPrice(cents)                     // 1999 → "$19.99"
calcCartSubtotal(items)                // sum of price × qty
calcShipping(subtotal)                 // free over $50, else $5.99
calcTax(subtotal, rate?)               // default 8.875% (NYC)
calcOrderTotal(sub, ship, tax)         // full total
getOrderStatusLabel(status)            // "out_for_delivery" → "Out for Delivery"
getOrderStatusColor(status)            // status → hex color
getNextOrderStatuses(status)           // valid next transitions
formatDate(iso)                        // "Mar 10, 2026"
generateId(prefix?)                    // "ABC12345" or "ORD-ABC12345"
isValidEmail(email)                    // boolean
isValidZip(zip)                        // boolean
```

### `@balloon/ui`

Shared React components used by both apps:

`Button` · `Badge` · `StatusBadge` · `Modal` · `Input` · `Card` · `Spinner`

---

## 🛠 Getting Started

### Prerequisites

- Node.js 18+
- Yarn 1.x (classic)

### Install

```bash
git clone https://github.com/renhotsai/balloon-shop.git
cd balloon-shop
yarn install
```

### Build shared packages

```bash
yarn build:packages
```

> **Required before first `yarn dev`** — `@balloon/types` and `@balloon/utils` compile to `dist/` which Next.js reads at startup.

### Develop

```bash
# Run both apps simultaneously
yarn dev

# Or run individually
yarn dev:storefront   # → http://localhost:3000
yarn dev:admin        # → http://localhost:3001
```

### Build for production

```bash
yarn build
```

### Type check

```bash
yarn type-check
```

---

## 🧱 Tech Stack

| Layer     | Technology                                                 |
| --------- | ---------------------------------------------------------- |
| Framework | [Next.js 14](https://nextjs.org) (App Router)              |
| Language  | [TypeScript 5](https://www.typescriptlang.org)             |
| Packages  | [Yarn Workspaces](https://yarnpkg.com/features/workspaces) |
| Styling   | [Tailwind CSS v3](https://tailwindcss.com)                 |
| State     | React Context + `useReducer`                               |
| Data      | In-memory mock store (swap in any API/DB)                  |

---

## 🗺 Roadmap

- [ ] Connect to a real database (Supabase / PlanetScale)
- [ ] Authentication (NextAuth.js)
- [ ] Stripe payment integration
- [ ] Email notifications (Resend)
- [ ] Deploy to Vercel
- [ ] GitHub Actions CI/CD

---

## 📄 License

MIT © [renhotsai](https://github.com/renhotsai)
