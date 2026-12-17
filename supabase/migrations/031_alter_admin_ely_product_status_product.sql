-- Tambah status_product pada Admin_Ely_Product (database existing)
ALTER TABLE "Admin_Ely_Product"
  ADD COLUMN IF NOT EXISTS status_product TEXT NOT NULL DEFAULT 'Available'
    CHECK (status_product IN ('Available', 'Not Available'));
