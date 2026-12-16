-- Aggregate daily visit counter for the Coming Soon page — additive only.

-- CreateTable
CREATE TABLE "coming_soon_visit_days" (
    "id" TEXT NOT NULL,
    "day" TEXT NOT NULL,
    "visits" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "coming_soon_visit_days_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "coming_soon_visit_days_day_key" ON "coming_soon_visit_days"("day");
