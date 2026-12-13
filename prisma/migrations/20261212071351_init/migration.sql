-- CreateTable
CREATE TABLE "Question" (
    "id" SERIAL NOT NULL,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "statement" TEXT NOT NULL,
    "times_solved" INTEGER NOT NULL DEFAULT 0,
    "level" TEXT NOT NULL,
    "meta_data" JSONB NOT NULL,
    "last_solved" TIMESTAMP(3),
    "next_due" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Question_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Test" (
    "id" SERIAL NOT NULL,
    "q_id" INTEGER NOT NULL,
    "input" JSONB NOT NULL,
    "expected" JSONB NOT NULL,
    "explanation" TEXT,
    "source" TEXT NOT NULL,
    "created" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Test_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Question_slug_key" ON "Question"("slug");

-- AddForeignKey
ALTER TABLE "Test" ADD CONSTRAINT "Test_q_id_fkey" FOREIGN KEY ("q_id") REFERENCES "Question"("id") ON DELETE CASCADE ON UPDATE CASCADE;
