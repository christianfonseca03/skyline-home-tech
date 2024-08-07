-- AlterTable
ALTER TABLE "Order" ADD COLUMN     "agreedOnTerms" BOOLEAN NOT NULL DEFAULT true,
ALTER COLUMN "items" SET DEFAULT '[]';
