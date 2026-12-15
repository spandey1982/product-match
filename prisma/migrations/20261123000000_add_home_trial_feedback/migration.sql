-- Anonymous at-home trial feedback — additive only, no changes to existing tables.

-- CreateTable
CREATE TABLE "home_trial_feedback" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "source" TEXT,
    "situations" TEXT NOT NULL,
    "notice" TEXT,
    "priorities" TEXT NOT NULL,
    "likelihood" TEXT,
    "locality" TEXT,

    CONSTRAINT "home_trial_feedback_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "home_trial_feedback_createdAt_idx" ON "home_trial_feedback"("createdAt");
