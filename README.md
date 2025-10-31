# Facilities Inventory System

A comprehensive web application for managing office assets, tracking consumable materials, and monitoring material checkouts and returns. Built with React, Express, and MySQL.

## Features

- **Asset Management** — Track office furniture and equipment with condition and status monitoring
- **Materials Inventory** — Manage consumable supplies with stock level tracking and low-stock alerts
- **Sign-In/Out Register** — Record material checkouts and returns with borrower tracking
- **Dashboard** — Real-time metrics and alerts for assets, materials, and overdue items
- **Role-Based Access Control** — Admin, Manager, Assistant, and User roles
- **Responsive Design** — Works on desktop, tablet, and mobile devices

## Technology Stack

**Frontend:**
- React 19 with TypeScript
- Tailwind CSS 4 for styling
- shadcn/ui component library
- tRPC for type-safe API calls

**Backend:**
- Express 4 server
- tRPC 11 for RPC procedures
- Drizzle ORM for database management

**Database:**
- MySQL with Drizzle migrations
- Automatic schema management

**Authentication:**
- Manus OAuth integration
- Session-based authentication

## Project Structure

```
facilities_inventory_system/
├── client/                    # React frontend
│   ├── src/
│   │   ├── pages/            # Page components (Dashboard, Assets, Materials, SignInOut)
│   │   ├── components/       # Reusable UI components
│   │   ├── lib/              # Utilities (tRPC client)
│   │   ├── App.tsx           # Main app with routing
│   │   └── main.tsx          # Entry point
│   ├── public/               # Static assets
│   └── index.html            # HTML template
├── server/                    # Express backend
│   ├── routers.ts            # tRPC procedure definitions
│   ├── db.ts                 # Database query helpers
│   └── _core/                # Framework infrastructure
├── drizzle/                   # Database schema and migrations
│   ├── schema.ts             # Table definitions
│   └── migrations/           # Generated migration files
├── shared/                    # Shared types and constants
├── storage/                   # S3 storage helpers
├── package.json              # Dependencies
├── tsconfig.json             # TypeScript configuration
├── vite.config.ts            # Vite build configuration
└── drizzle.config.ts         # Drizzle ORM configuration
```

## Database Schema

### Users Table
- `id` — Primary key
- `openId` — Manus OAuth identifier
- `name` — User name
- `email` — User email
- `role` — User role (user, admin, manager, assistant)
- `createdAt`, `updatedAt` — Timestamps

### Assets Table
- `id` — Primary key
- `assetId` — Unique asset identifier
- `assetType` — Type of asset (Office Desk, Chair, etc.)
- `description` — Asset description
- `serialNumber`, `barcode` — Identification numbers
- `building`, `floor`, `room` — Location information
- `assignedTo` — Department or person assigned
- `purchaseDate` — Purchase date
- `condition` — Asset condition (excellent, good, fair, poor, damaged)
- `warrantyExpiry`, `inspectionDue` — Maintenance dates
- `status` — Asset status (active, inactive, maintenance, retired)
- `notes` — Additional notes
- `createdAt`, `updatedAt` — Timestamps

### Materials Table
- `id` — Primary key
- `itemId` — Unique item identifier
- `itemName` — Material name
- `category` — Category (Electrical, Painting, Tools, etc.)
- `description` — Material description
- `quantityInStock` — Current quantity
- `reorderLevel` — Minimum quantity threshold
- `quantityOnOrder` — Quantity on pending order
- `pricePerUnit` — Unit price
- `unit` — Unit of measurement (piece, box, liter, etc.)
- `lowStockAlert` — Flag for low stock
- `lastUpdated`, `createdAt`, `updatedAt` — Timestamps

### SignInOutRegister Table
- `id` — Primary key
- `materialId` — Foreign key to materials
- `borrowerName` — Name of borrower
- `borrowerId` — Foreign key to users
- `woReqNo` — Work order/request number
- `projectType` — Type of project
- `destinationDepartment` — Department or area
- `quantityBorrowed` — Quantity checked out
- `dateTimeOut` — Checkout timestamp
- `expectedReturnDate` — Expected return date
- `dateTimeReturned` — Actual return timestamp
- `quantityReturned` — Quantity returned
- `status` — Status (borrowed, returned, overdue, lost)
- `notes` — Additional notes
- `createdAt`, `updatedAt` — Timestamps

## API Endpoints

All endpoints are tRPC procedures under `/api/trpc`:

### Assets
- `assets.list` — Get all assets
- `assets.getById` — Get asset by ID
- `assets.create` — Create new asset (protected)
- `assets.update` — Update asset (protected)
- `assets.delete` — Delete asset (protected)

### Materials
- `materials.list` — Get all materials
- `materials.getById` — Get material by ID
- `materials.lowStock` — Get low stock materials
- `materials.create` — Create new material (protected)
- `materials.update` — Update material (protected)
- `materials.delete` — Delete material (protected)

### Sign-In/Out Register
- `signInOut.list` — Get all transactions
- `signInOut.getById` — Get transaction by ID
- `signInOut.activeBorrows` — Get active checkouts
- `signInOut.overdueBorrows` — Get overdue items
- `signInOut.checkout` — Check out material (protected)
- `signInOut.checkin` — Check in material (protected)

### Authentication
- `auth.me` — Get current user
- `auth.logout` — Logout user

## Getting Started

### Prerequisites
- Node.js 22.13.0 or higher
- pnpm package manager
- MySQL database

### Installation

1. **Install dependencies:**
   ```bash
   pnpm install
   ```

2. **Set up environment variables:**
   Create a `.env.local` file with:
   ```
   DATABASE_URL=mysql://user:password@localhost:3306/facilities_inventory
   JWT_SECRET=your-secret-key
   VITE_APP_ID=your-app-id
   OAUTH_SERVER_URL=https://api.manus.im
   VITE_OAUTH_PORTAL_URL=https://login.manus.im
   ```

3. **Set up the database:**
   ```bash
   pnpm db:push
   ```

4. **Start the development server:**
   ```bash
   pnpm dev
   ```

   The application will be available at `http://localhost:3000`

## Development

### Adding a New Feature

1. **Update the database schema** in `drizzle/schema.ts`
2. **Run migrations:**
   ```bash
   pnpm db:push
   ```
3. **Add query helpers** in `server/db.ts`
4. **Create tRPC procedures** in `server/routers.ts`
5. **Build the UI** in `client/src/pages/` or `client/src/components/`
6. **Add routes** in `client/src/App.tsx`

### Running Tests

```bash
pnpm test
```

### Building for Production

```bash
pnpm build
```

## Deployment

The application is designed for deployment on the Manus platform with automatic scaling and CDN support.

**To deploy:**
1. Create a checkpoint via the Management UI
2. Click the "Publish" button to deploy to production

For custom deployments, ensure:
- Node.js runtime is available
- MySQL database is configured
- Environment variables are set
- SSL/TLS is enabled for production

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `DATABASE_URL` | MySQL connection string | Yes |
| `JWT_SECRET` | Session signing secret | Yes |
| `VITE_APP_ID` | Manus OAuth app ID | Yes |
| `OAUTH_SERVER_URL` | OAuth server URL | Yes |
| `VITE_OAUTH_PORTAL_URL` | OAuth login portal URL | Yes |
| `VITE_APP_TITLE` | Application title | No |
| `VITE_APP_LOGO` | Logo image URL | No |

## Contributing

When contributing to this project:
1. Follow the existing code structure and naming conventions
2. Ensure all TypeScript types are properly defined
3. Add database migrations for schema changes
4. Test all new features thoroughly
5. Update documentation as needed

## Troubleshooting

### Database Connection Issues
- Verify `DATABASE_URL` is correct
- Ensure MySQL server is running
- Check database credentials

### Build Errors
- Clear `node_modules` and reinstall: `pnpm install`
- Clear build cache: `pnpm clean`
- Rebuild: `pnpm build`

### Authentication Issues
- Verify OAuth credentials in environment variables
- Check that OAuth server is accessible
- Clear browser cookies and try again

## License

This project is proprietary software. All rights reserved.

## Support

For issues, questions, or feature requests, please contact the Manus team.

---

**Last Updated:** October 2025
**Version:** 1.0.0
