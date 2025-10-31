import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, decimal, boolean } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin", "manager", "assistant"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Assets table - Tracks office furniture and equipment
 * Includes desks, chairs, cabinets, fridges, hydroboils, etc.
 */
export const assets = mysqlTable("assets", {
  id: int("id").autoincrement().primaryKey(),
  assetId: varchar("assetId", { length: 50 }).notNull().unique(), // e.g., ASSET-001
  assetType: varchar("assetType", { length: 100 }).notNull(), // e.g., Office Desk, Chair, Cabinet
  description: text("description"),
  serialNumber: varchar("serialNumber", { length: 100 }),
  barcode: varchar("barcode", { length: 100 }),
  building: varchar("building", { length: 100 }),
  floor: varchar("floor", { length: 50 }),
  room: varchar("room", { length: 100 }),
  assignedTo: varchar("assignedTo", { length: 100 }), // Department or person
  purchaseDate: timestamp("purchaseDate"),
  condition: mysqlEnum("condition", ["excellent", "good", "fair", "poor", "damaged"]).default("good"),
  warrantyExpiry: timestamp("warrantyExpiry"),
  inspectionDue: timestamp("inspectionDue"),
  status: mysqlEnum("status", ["active", "inactive", "maintenance", "retired"]).default("active"),
  notes: text("notes"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Asset = typeof assets.$inferSelect;
export type InsertAsset = typeof assets.$inferInsert;

/**
 * Materials table - Tracks consumable materials and supplies
 * Includes electrical materials, painting supplies, tools, etc.
 */
export const materials = mysqlTable("materials", {
  id: int("id").autoincrement().primaryKey(),
  itemId: varchar("itemId", { length: 50 }).notNull().unique(), // e.g., MAT-001
  itemName: varchar("itemName", { length: 200 }).notNull(),
  category: varchar("category", { length: 100 }).notNull(), // e.g., Electrical, Painting, Tools
  description: text("description"),
  quantityInStock: int("quantityInStock").default(0),
  reorderLevel: int("reorderLevel").default(10),
  quantityOnOrder: int("quantityOnOrder").default(0),
  pricePerUnit: decimal("pricePerUnit", { precision: 10, scale: 2 }),
  unit: varchar("unit", { length: 50 }), // e.g., piece, box, liter, meter
  lowStockAlert: boolean("lowStockAlert").default(false),
  lastUpdated: timestamp("lastUpdated").defaultNow().onUpdateNow(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Material = typeof materials.$inferSelect;
export type InsertMaterial = typeof materials.$inferInsert;

/**
 * Sign-In/Out Register - Tracks material and tool checkouts
 * Records when facilities assistants borrow materials for daily tasks
 */
export const signInOutRegister = mysqlTable("signInOutRegister", {
  id: int("id").autoincrement().primaryKey(),
  materialId: int("materialId").notNull(), // Foreign key to materials table
  borrowerName: varchar("borrowerName", { length: 100 }).notNull(),
  borrowerId: int("borrowerId"), // Foreign key to users table
  woReqNo: varchar("woReqNo", { length: 100 }), // Work Order / Request Number
  projectType: varchar("projectType", { length: 100 }), // e.g., Maintenance, Repair, Installation
  destinationDepartment: varchar("destinationDepartment", { length: 100 }), // Department or area
  quantityBorrowed: int("quantityBorrowed").default(1),
  dateTimeOut: timestamp("dateTimeOut").defaultNow().notNull(),
  expectedReturnDate: timestamp("expectedReturnDate"),
  dateTimeReturned: timestamp("dateTimeReturned"),
  quantityReturned: int("quantityReturned"),
  status: mysqlEnum("status", ["borrowed", "returned", "overdue", "lost"]).default("borrowed"),
  notes: text("notes"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type SignInOut = typeof signInOutRegister.$inferSelect;
export type InsertSignInOut = typeof signInOutRegister.$inferInsert;