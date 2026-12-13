-- AlterTable
ALTER TABLE "Question" ADD COLUMN     "lists" TEXT[],
ADD COLUMN     "pattern" TEXT,
ADD COLUMN     "tags" TEXT[];
