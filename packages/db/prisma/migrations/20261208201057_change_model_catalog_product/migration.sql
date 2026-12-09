/*
  Warnings:

  - You are about to drop the column `catalogId` on the `products` table. All the data in the column will be lost.
  - You are about to drop the column `sortOrder` on the `products` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[slug]` on the table `products` will be added. If there are existing duplicate values, this will fail.

*/
-- DropForeignKey
ALTER TABLE "products" DROP CONSTRAINT "products_catalogId_fkey";

-- DropIndex
DROP INDEX "products_catalogId_isActive_idx";

-- DropIndex
DROP INDEX "products_catalogId_slug_key";

-- DropIndex
DROP INDEX "products_catalogId_sortOrder_idx";

-- AlterTable
ALTER TABLE "catalogs" ADD COLUMN     "productId" TEXT;

-- AlterTable
ALTER TABLE "products" DROP COLUMN "catalogId",
DROP COLUMN "sortOrder";

-- CreateTable
CREATE TABLE "catalog_products" (
    "id" TEXT NOT NULL,
    "catalogId" TEXT NOT NULL,
    "productId" TEXT NOT NULL,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "catalog_products_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "catalog_products_catalogId_sortOrder_idx" ON "catalog_products"("catalogId", "sortOrder");

-- CreateIndex
CREATE INDEX "catalog_products_productId_idx" ON "catalog_products"("productId");

-- CreateIndex
CREATE UNIQUE INDEX "catalog_products_catalogId_productId_key" ON "catalog_products"("catalogId", "productId");

-- CreateIndex
CREATE INDEX "products_isActive_idx" ON "products"("isActive");

-- CreateIndex
CREATE UNIQUE INDEX "products_slug_key" ON "products"("slug");

-- AddForeignKey
ALTER TABLE "catalogs" ADD CONSTRAINT "catalogs_productId_fkey" FOREIGN KEY ("productId") REFERENCES "products"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "catalog_products" ADD CONSTRAINT "catalog_products_catalogId_fkey" FOREIGN KEY ("catalogId") REFERENCES "catalogs"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "catalog_products" ADD CONSTRAINT "catalog_products_productId_fkey" FOREIGN KEY ("productId") REFERENCES "products"("id") ON DELETE CASCADE ON UPDATE CASCADE;
