-- Coming Soon page: arrival source + device class on the visit counter, and
-- arrival source on contacts. Additive/relaxing only; existing rows keep working.

ALTER TABLE "coming_soon_contacts" ADD COLUMN "source" TEXT;

ALTER TABLE "coming_soon_visit_days" ADD COLUMN "source" TEXT NOT NULL DEFAULT 'direct';
ALTER TABLE "coming_soon_visit_days" ADD COLUMN "device" TEXT NOT NULL DEFAULT 'desktop';

DROP INDEX "coming_soon_visit_days_day_key";
CREATE UNIQUE INDEX "coming_soon_visit_days_day_source_device_key" ON "coming_soon_visit_days"("day", "source", "device");
