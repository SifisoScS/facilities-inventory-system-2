import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, assets, InsertAsset, materials, InsertMaterial, signInOutRegister, InsertSignInOut } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

export async function getAllUsers() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(users).orderBy(users.createdAt);
}

// Assets queries
export async function getAllAssets() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(assets).orderBy(assets.createdAt);
}

export async function getAssetById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(assets).where(eq(assets.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function createAsset(asset: InsertAsset) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(assets).values(asset);
  return result;
}

export async function updateAsset(id: number, asset: Partial<InsertAsset>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.update(assets).set({ ...asset, updatedAt: new Date() }).where(eq(assets.id, id));
}

export async function deleteAsset(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.delete(assets).where(eq(assets.id, id));
}

// Materials queries
export async function getAllMaterials() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(materials).orderBy(materials.createdAt);
}

export async function getMaterialById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(materials).where(eq(materials.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function createMaterial(material: InsertMaterial) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(materials).values(material);
  return result;
}

export async function updateMaterial(id: number, material: Partial<InsertMaterial>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.update(materials).set({ ...material, updatedAt: new Date() }).where(eq(materials.id, id));
}

export async function deleteMaterial(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.delete(materials).where(eq(materials.id, id));
}

export async function getLowStockMaterials() {
  const db = await getDb();
  if (!db) return [];
  const { sql } = await import("drizzle-orm");
  return db.select().from(materials).where(sql`${materials.quantityInStock} <= ${materials.reorderLevel}`);
}

// Sign-In/Out Register queries
export async function getAllSignInOuts() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(signInOutRegister).orderBy(signInOutRegister.dateTimeOut);
}

export async function getSignInOutById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(signInOutRegister).where(eq(signInOutRegister.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function createSignInOut(record: InsertSignInOut) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(signInOutRegister).values(record);
  return result;
}

export async function updateSignInOut(id: number, record: Partial<InsertSignInOut>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.update(signInOutRegister).set({ ...record, updatedAt: new Date() }).where(eq(signInOutRegister.id, id));
}

export async function getActiveBorrows() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(signInOutRegister).where(eq(signInOutRegister.status, "borrowed"));
}

export async function getOverdueBorrows() {
  const db = await getDb();
  if (!db) return [];
  const now = new Date();
  const { sql } = await import("drizzle-orm");
  return db.select().from(signInOutRegister).where(
    sql`${signInOutRegister.status} = 'borrowed' AND ${signInOutRegister.expectedReturnDate} < ${now}`
  );
}
