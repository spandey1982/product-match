-- Aggregate click counter for tracked Coming Soon links — additive only.

-- CreateTable
CREATE TABLE "coming_soon_click_days" (
    "id" TEXT NOT NULL,
    "day" TEXT NOT NULL,
    "target" TEXT NOT NULL,
    "source" TEXT NOT NULL DEFAULT 'direct',
    "clicks" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "coming_soon_click_days_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "coming_soon_click_days_day_target_source_key" ON "coming_soon_click_days"("day", "target", "source");
