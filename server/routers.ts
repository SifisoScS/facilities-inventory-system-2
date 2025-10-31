import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { z } from "zod";
import {
  getAllAssets, getAssetById, createAsset, updateAsset, deleteAsset,
  getAllMaterials, getMaterialById, createMaterial, updateMaterial, deleteMaterial, getLowStockMaterials,
  getAllSignInOuts, getSignInOutById, createSignInOut, updateSignInOut, getActiveBorrows, getOverdueBorrows
} from "./db";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // Assets management
  assets: router({
    list: publicProcedure.query(() => getAllAssets()),
    getById: publicProcedure.input(z.object({ id: z.number() })).query(({ input }) => getAssetById(input.id)),
    create: protectedProcedure
      .input(z.object({
        assetId: z.string(),
        assetType: z.string(),
        description: z.string().optional(),
        serialNumber: z.string().optional(),
        barcode: z.string().optional(),
        building: z.string().optional(),
        floor: z.string().optional(),
        room: z.string().optional(),
        assignedTo: z.string().optional(),
        purchaseDate: z.date().optional(),
        condition: z.enum(["excellent", "good", "fair", "poor", "damaged"]).optional(),
        warrantyExpiry: z.date().optional(),
        inspectionDue: z.date().optional(),
        status: z.enum(["active", "inactive", "maintenance", "retired"]).optional(),
        notes: z.string().optional(),
      }))
      .mutation(({ input }) => createAsset(input)),
    update: protectedProcedure
      .input(z.object({
        id: z.number(),
        data: z.object({
          assetType: z.string().optional(),
          description: z.string().optional(),
          condition: z.enum(["excellent", "good", "fair", "poor", "damaged"]).optional(),
          status: z.enum(["active", "inactive", "maintenance", "retired"]).optional(),
          assignedTo: z.string().optional(),
          notes: z.string().optional(),
        }),
      }))
      .mutation(({ input }) => updateAsset(input.id, input.data)),
    delete: protectedProcedure
      .input(z.object({ id: z.number() }))
      .mutation(({ input }) => deleteAsset(input.id)),
  }),

  // Materials management
  materials: router({
    list: publicProcedure.query(() => getAllMaterials()),
    getById: publicProcedure.input(z.object({ id: z.number() })).query(({ input }) => getMaterialById(input.id)),
    lowStock: publicProcedure.query(() => getLowStockMaterials()),
    create: protectedProcedure
      .input(z.object({
        itemId: z.string(),
        itemName: z.string(),
        category: z.string(),
        description: z.string().optional(),
        quantityInStock: z.number().optional(),
        reorderLevel: z.number().optional(),
        quantityOnOrder: z.number().optional(),
        pricePerUnit: z.string().optional(),
        unit: z.string().optional(),
        lowStockAlert: z.boolean().optional(),
      }))
      .mutation(({ input }) => createMaterial(input)),
    update: protectedProcedure
      .input(z.object({
        id: z.number(),
        data: z.object({
          itemName: z.string().optional(),
          category: z.string().optional(),
          quantityInStock: z.number().optional(),
          reorderLevel: z.number().optional(),
          quantityOnOrder: z.number().optional(),
          pricePerUnit: z.string().optional(),
          unit: z.string().optional(),
          lowStockAlert: z.boolean().optional(),
        }),
      }))
      .mutation(({ input }) => updateMaterial(input.id, input.data)),
    delete: protectedProcedure
      .input(z.object({ id: z.number() }))
      .mutation(({ input }) => deleteMaterial(input.id)),
  }),

  // Sign-In/Out Register
  signInOut: router({
    list: publicProcedure.query(() => getAllSignInOuts()),
    getById: publicProcedure.input(z.object({ id: z.number() })).query(({ input }) => getSignInOutById(input.id)),
    activeBorrows: publicProcedure.query(() => getActiveBorrows()),
    overdueBorrows: publicProcedure.query(() => getOverdueBorrows()),
    checkout: protectedProcedure
      .input(z.object({
        materialId: z.number(),
        borrowerName: z.string(),
        woReqNo: z.string().optional(),
        projectType: z.string().optional(),
        destinationDepartment: z.string().optional(),
        quantityBorrowed: z.number().optional(),
        expectedReturnDate: z.date().optional(),
        notes: z.string().optional(),
      }))
      .mutation(({ input, ctx }) => createSignInOut({
        ...input,
        borrowerId: ctx.user?.id,
        status: "borrowed",
      })),
    checkin: protectedProcedure
      .input(z.object({
        id: z.number(),
        quantityReturned: z.number().optional(),
        notes: z.string().optional(),
      }))
      .mutation(({ input }) => updateSignInOut(input.id, {
        dateTimeReturned: new Date(),
        quantityReturned: input.quantityReturned,
        status: "returned",
        notes: input.notes,
      })),
  }),
});

export type AppRouter = typeof appRouter;
