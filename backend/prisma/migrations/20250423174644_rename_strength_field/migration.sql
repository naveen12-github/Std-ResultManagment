/*
  Warnings:

  - You are about to drop the column `Strength` on the `Class` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Class" DROP COLUMN "Strength",
ADD COLUMN     "strength" INTEGER NOT NULL DEFAULT 0;
