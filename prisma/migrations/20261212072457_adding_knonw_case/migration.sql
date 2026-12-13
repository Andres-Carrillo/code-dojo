-- CreateTable
CREATE TABLE "KnownCase" (
    "id" SERIAL NOT NULL,
    "slug" TEXT NOT NULL,
    "input" JSONB NOT NULL,
    "expected" JSONB NOT NULL,

    CONSTRAINT "KnownCase_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "KnownCase_slug_idx" ON "KnownCase"("slug");
