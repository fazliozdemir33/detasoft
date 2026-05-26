import { PrismaClient } from '@prisma/client'

// Using a unique key to force recreation of the client if the previous one was stale
const globalForPrisma = global as unknown as { prisma_v6: PrismaClient };

export const prisma =
  globalForPrisma.prisma_v6 ||
  new PrismaClient({
    log: ['query', 'error', 'warn'],
  });

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma_v6 = prisma;
