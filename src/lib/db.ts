import { PrismaClient } from '@prisma/client';

declare global {
  var prisma: PrismaClient | undefined;
}

let prismaClient: PrismaClient;
let hasDb = false;

if (process.env.DATABASE_URL) {
  try {
    prismaClient = globalThis.prisma || new PrismaClient({
      datasources: {
        db: {
          url: process.env.DATABASE_URL,
        },
      },
    });
    if (process.env.NODE_ENV !== 'production') {
      globalThis.prisma = prismaClient;
    }
    hasDb = true;
  } catch (error) {
    console.error('Failed to initialize Prisma Client with DATABASE_URL:', error);
    prismaClient = new PrismaClient(); // Fallback instance
  }
} else {
  // Safe mock or unconfigured instance
  prismaClient = new PrismaClient();
}

export const db = prismaClient;
export const isDbConnected = hasDb;
