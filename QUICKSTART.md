# Facilities Inventory System - Quick Start Guide

## One-Click Setup

Follow these simple steps to get your Facilities Inventory System up and running:

### Step 1: Extract the Archive

Extract the `facilities_inventory_system.zip` file to your desired location:

```bash
unzip facilities_inventory_system.zip
cd facilities_inventory_system
```

### Step 2: Install Dependencies

Install all required packages using pnpm:

```bash
pnpm install
```

This will install all Node.js dependencies listed in `package.json`.

### Step 3: Configure Environment Variables

Create a `.env.local` file in the project root with the following variables:

```
DATABASE_URL=mysql://user:password@localhost:3306/facilities_inventory
JWT_SECRET=your-secure-random-secret-key-here
VITE_APP_ID=your-manus-oauth-app-id
OAUTH_SERVER_URL=https://api.manus.im
VITE_OAUTH_PORTAL_URL=https://login.manus.im
VITE_APP_TITLE=Facilities Inventory System
VITE_APP_LOGO=https://your-domain.com/logo.png
```

**Important:** Replace the placeholder values with your actual configuration.

### Step 4: Set Up the Database

Initialize the database schema:

```bash
pnpm db:push
```

This command will:
- Create all necessary database tables
- Set up relationships between tables
- Initialize the schema for Assets, Materials, and Sign-In/Out Register

### Step 5: Start the Development Server

Launch the application:

```bash
pnpm dev
```

The application will start on `http://localhost:3000`

### Step 6: Access the Application

1. Open your browser and navigate to `http://localhost:3000`
2. Click "Login" to authenticate using Manus OAuth
3. You'll be redirected to the dashboard upon successful login

---

## What's Included

### Core Modules

**Dashboard** — Overview of your facilities inventory with key metrics and quick actions

**Assets Management** — Track office furniture and equipment with condition monitoring

**Materials Inventory** — Manage consumable supplies with low-stock alerts

**Sign-In/Out Register** — Record material checkouts and returns

**Alerts** — Monitor critical issues (low stock, overdue items, maintenance, warranty expiration)

### Documentation Files

- **README.md** — Complete developer guide and API documentation
- **userGuide.md** — User manual with feature walkthroughs
- **TESTING.md** — Comprehensive testing procedures and test cases
- **DEPLOYMENT.md** — Production deployment guide
- **todo.md** — Project feature checklist

---

## Database Setup Details

### MySQL Database Creation

If you need to create the database manually:

```sql
CREATE DATABASE facilities_inventory;
CREATE USER 'facilities_user'@'localhost' IDENTIFIED BY 'strong_password';
GRANT ALL PRIVILEGES ON facilities_inventory.* TO 'facilities_user'@'localhost';
FLUSH PRIVILEGES;
```

Then update your `DATABASE_URL` in `.env.local`:

```
DATABASE_URL=mysql://facilities_user:strong_password@localhost:3306/facilities_inventory
```

### Tables Created

The system automatically creates these tables:

- **users** — User accounts and authentication
- **assets** — Office furniture and equipment inventory
- **materials** — Consumable supplies and materials
- **signInOutRegister** — Material checkout/return transactions

---

## First Steps After Login

1. **Add Your First Asset**
   - Click "Assets" in the sidebar
   - Click "Add Asset"
   - Fill in asset details (ID, Type, Location, Condition, Status)
   - Click "Save Asset"

2. **Add Your First Material**
   - Click "Materials" in the sidebar
   - Click "Add Material"
   - Fill in material details (ID, Name, Category, Quantity, Reorder Level)
   - Click "Save Material"

3. **Record a Checkout**
   - Click "Sign-In/Out" in the sidebar
   - Click "Check Out Material"
   - Select a material and borrower
   - Set expected return date
   - Click "Check Out"

4. **Monitor Alerts**
   - Click "View Alerts" in the Quick Actions section
   - Review low stock, overdue, and maintenance alerts

---

## Troubleshooting

### Port Already in Use

If port 3000 is already in use, you can specify a different port:

```bash
pnpm dev -- --port 3001
```

### Database Connection Error

Verify your `DATABASE_URL` in `.env.local`:
- Check MySQL server is running
- Verify credentials are correct
- Ensure database exists

### OAuth Login Issues

- Verify `VITE_APP_ID` is correct
- Check `OAUTH_SERVER_URL` is accessible
- Clear browser cookies and try again

### Missing Dependencies

If you encounter missing dependencies:

```bash
pnpm install --force
pnpm db:push
```

---

## Available Commands

```bash
# Start development server
pnpm dev

# Build for production
pnpm build

# Run production build
pnpm start

# Push database schema changes
pnpm db:push

# Run tests
pnpm test

# Type checking
pnpm type-check

# Linting
pnpm lint
```

---

## Project Structure

```
facilities_inventory_system/
├── client/                 # React frontend
│   ├── src/
│   │   ├── pages/         # Page components
│   │   ├── components/    # Reusable UI components
│   │   └── lib/           # Utilities
├── server/                # Express backend
│   ├── routers.ts         # API procedures
│   └── db.ts              # Database queries
├── drizzle/               # Database schema
├── package.json           # Dependencies
├── .env.local             # Environment variables (create this)
└── README.md              # Full documentation
```

---

## Support & Documentation

- **User Guide:** See `userGuide.md` for feature walkthroughs
- **Developer Guide:** See `README.md` for technical documentation
- **Testing:** See `TESTING.md` for test procedures
- **Deployment:** See `DEPLOYMENT.md` for production setup

---

## Next Steps

1. ✅ Extract and install
2. ✅ Configure environment
3. ✅ Set up database
4. ✅ Start the server
5. ✅ Login and explore
6. 📖 Read the user guide for detailed feature information
7. 🚀 Deploy to production using DEPLOYMENT.md

---

**Ready to go!** Your Facilities Inventory System is now running. Start by adding your first asset or material to get familiar with the system.

For detailed information about features and configuration, refer to the documentation files included in this package.

**Last Updated:** October 2025
**Version:** 1.0.0
