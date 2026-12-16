-- Coming Soon contacts: flag visitors who asked for a free trial — additive only.
ALTER TABLE "coming_soon_contacts" ADD COLUMN "wantsTrial" BOOLEAN NOT NULL DEFAULT false;
