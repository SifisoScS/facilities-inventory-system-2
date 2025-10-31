# Facilities Inventory System - User Guide

## Overview

The **Facilities Inventory System** is a comprehensive web application designed to help facilities teams manage office assets, track consumable materials, and monitor material checkouts and returns. The system provides real-time visibility into your facilities inventory and enables efficient tracking of equipment and supplies.

**Purpose:** Streamline asset management, inventory control, and material distribution for facilities operations.

**Access:** Login required with Manus OAuth authentication. Available to authorized facilities staff and administrators.

---

## Powered by Manus

This application is built with cutting-edge technology:

**Frontend:** React 19 + TypeScript + Tailwind CSS 4 + shadcn/ui components for a modern, responsive interface

**Backend:** Express 4 + tRPC 11 for type-safe API procedures with zero-runtime overhead

**Database:** MySQL with Drizzle ORM for robust data persistence and migrations

**Authentication:** Manus OAuth for secure, seamless user authentication

**Deployment:** Auto-scaling infrastructure with global CDN for high availability and performance

---

## Using Your Website

### Dashboard

The **Dashboard** is your command center, displaying key metrics at a glance:

- **Total Assets** — Count of all office furniture and equipment in your inventory
- **Materials in Stock** — Number of consumable items available
- **Active Checkouts** — Materials currently borrowed by facilities staff
- **Overdue Items** — Materials not returned on time (requires immediate attention)

The dashboard also shows **Low Stock Alerts** for materials below reorder levels and **Overdue Checkouts** that need follow-up.

### Managing Assets

Navigate to **Assets** to view and manage office furniture and equipment.

**View Assets:** Click "Assets" in the sidebar to see a table of all registered assets with their type, location, condition, and status.

**Add New Asset:** Click "Add Asset" and fill in the asset details including ID, type, location (building/floor/room), condition, and status. Required fields are marked with an asterisk (*).

**Edit Asset:** Click the edit icon next to any asset to update its information, such as changing condition status or reassigning to a different department.

**Delete Asset:** Click the delete icon to remove an asset from the system (use with caution).

Each asset displays its condition (Excellent, Good, Fair, Poor, Damaged) and status (Active, Inactive, Maintenance, Retired) with color-coded badges for quick identification.

### Managing Materials

Navigate to **Materials** to manage consumable supplies and inventory.

**View Inventory:** Click "Materials" in the sidebar to see all materials with current stock levels, reorder levels, and status.

**Add Material:** Click "Add Material" to create a new inventory item. Enter the item ID, name, category (Electrical, Painting, Tools, etc.), quantity in stock, reorder level, and price per unit.

**Low Stock Alerts:** Materials below their reorder level are highlighted in yellow at the top of the page. The table shows "Low Stock" status for items needing reorder.

**Update Stock:** Click the edit icon to adjust quantities, reorder levels, or other material details.

**Delete Material:** Click the delete icon to remove a material from inventory.

The system automatically flags items when stock falls below the reorder level, helping you maintain adequate supplies.

### Sign-In/Out Register

Navigate to **Sign-In/Out** to manage material checkouts and returns for daily facilities tasks.

**Check Out Material:** Click "Check Out Material" to record when a facilities assistant borrows materials. Fill in:
- Material to borrow (select from dropdown)
- Borrower name
- Work Order/Request number (optional)
- Project type (Maintenance, Repair, etc.)
- Destination department or area
- Quantity borrowed
- Expected return date
- Any additional notes

**Check In Material:** In the "Active Checkouts" section, click "Check In" next to the borrowed item to record its return. Confirm the quantity returned and add any notes about the condition or usage.

**View Transaction History:** Scroll down to see all past checkouts and returns, including borrower, material, dates, and status (Borrowed, Returned, Overdue, Lost).

**Overdue Tracking:** Items not returned by their expected date are flagged as "Overdue" and appear in the Overdue Items card at the top of the page.

---

## Managing Your Website

### Dashboard Features

**Settings Panel** — Access via Management UI to configure:
- Website name and logo
- Visibility settings (public/private)
- Domain configuration

**Database Panel** — View and manage all data directly:
- Browse Assets, Materials, and Sign-In/Out records
- Execute SQL queries for advanced operations
- Export data for reporting

**Notifications** — Built-in notification system for:
- Low stock alerts
- Overdue item reminders
- System announcements

### User Roles

The system supports role-based access:
- **Admin** — Full access to all features, user management, and settings
- **Manager** — Can manage assets and materials, view reports
- **Assistant** — Can check out/in materials and view inventory
- **User** — View-only access to inventory

---

## Key Features

**Real-Time Inventory Tracking** — See stock levels update instantly as materials are checked out and returned.

**Asset Condition Management** — Track the condition of office furniture with status indicators (Excellent to Damaged) and maintenance alerts.

**Low Stock Alerts** — Automatic notifications when materials fall below reorder levels, preventing stockouts.

**Overdue Tracking** — Identify materials not returned on time with visual alerts and reports.

**Transaction History** — Complete audit trail of all checkouts and returns with timestamps and borrower information.

**Responsive Design** — Works seamlessly on desktop, tablet, and mobile devices for on-the-go access.

---

## Next Steps

**Talk to Manus AI anytime** to request changes, add features, or customize the system to your specific needs.

**Start by adding your first asset or material** using the "Add Asset" or "Add Material" buttons to populate your inventory.

**Set up your team's workflow** by establishing standard categories, locations, and reorder levels for your materials.

**Monitor your dashboard daily** to stay on top of low stock alerts and overdue items, ensuring smooth facilities operations.

---

## Support & Feedback

For technical support, feature requests, or questions about using the Facilities Inventory System, please reach out to the Manus team. We're here to help you optimize your facilities management!

**Last Updated:** October 2025
