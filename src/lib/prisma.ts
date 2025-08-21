// /lib/prisma.ts
import { PrismaClient } from "@prisma/client";

const globalForPrisma = global as unknown as { prisma?: PrismaClient };

// se já existir no escopo global, reaproveita. se não, cria novo
export const prisma = globalForPrisma.prisma ?? new PrismaClient();

// sempre reaproveita a mesma instância
globalForPrisma.prisma = prisma;
