-- Coming Soon page contact capture — additive only.

-- CreateTable
CREATE TABLE "coming_soon_contacts" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "email" TEXT,
    "phone" TEXT,

    CONSTRAINT "coming_soon_contacts_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "coming_soon_contacts_createdAt_idx" ON "coming_soon_contacts"("createdAt");
