/*
  Warnings:

  - A unique constraint covering the columns `[authUserId]` on the table `Resource` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "Resource" ADD COLUMN     "authUserId" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "Resource_authUserId_key" ON "Resource"("authUserId");
