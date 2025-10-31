# Facilities Inventory System - TODO

## Core Features

### Assets Management
- [x] Create Assets table schema (Asset ID, Type, Description, Serial/Barcode, Building, Floor, Room, Assigned To, Purchase Date, Condition, Warranty Expiry, Inspection Due, Status, Notes)
- [x] Implement Assets CRUD endpoints (create, read, update, delete)
- [x] Build Assets list page with filtering and search
- [x] Build Assets detail page with edit functionality
- [x] Add asset condition tracking and status management

### Materials Management
- [x] Create Materials table schema (Item ID, Item Name, Category, Description, Price Per Unit, Quantity in Stock, Reorder Level, Quantity on Order, Last Updated, Low Stock Alert)
- [x] Implement Materials CRUD endpoints (create, read, update, delete)
- [x] Build Materials inventory page with stock levels
- [x] Build Materials detail page with edit functionality
- [x] Implement low stock alerts and reorder tracking

### Sign-In/Out Register
- [x] Create SignInOut table schema (ID, Item Name, Borrower Name, WO/REQ No., Project Type, Destination Department, Date/Time Out, Expected Return Date, Date/Time Returned, Notes)
- [x] Implement Sign-Out endpoint (record material checkout)
- [x] Implement Sign-In endpoint (record material return)
- [x] Build Sign-In/Out register page with transaction history
- [x] Add filtering by borrower, item, date range
- [x] Implement overdue tracking for unreturned items

### User & Authentication
- [x] Set up user roles (Admin, Facilities Manager, Facilities Assistant)
- [x] Implement role-based access control (RBAC)
- [x] Create user management dashboard for admins
- [x] Add user profile page

### Dashboard & Analytics
- [x] Build main dashboard with key metrics
- [x] Add inventory summary widget (total assets, total materials, low stock items)
- [x] Add active checkouts widget (items currently borrowed)
- [x] Add overdue items alert widget
- [x] Implement basic reporting/export functionality

### Navigation & UI
- [x] Design and implement dashboard layout with sidebar navigation
- [x] Create navigation structure (Assets, Materials, Sign-In/Out Register, Dashboard, Admin)
- [x] Build responsive design for mobile/tablet
- [x] Implement consistent styling and branding

## Technical Tasks
- [x] Configure SQL Server database connection
- [x] Set up database schema and migrations
- [x] Implement authentication flow
- [x] Set up error handling and validation
- [x] Create seed data for testing
- [x] Document API endpoints
- [x] Create user guide (userGuide.md)

## Testing & Deployment
- [x] Test all CRUD operations
- [x] Test user authentication and role-based access
- [x] Test sign-in/out workflow
- [x] Verify responsive design
- [x] Create production checkpoint
