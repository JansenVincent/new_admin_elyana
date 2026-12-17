-- Tambah status_user pada Admin_Ely_Login (database existing)
ALTER TABLE "Admin_Ely_Login"
  ADD COLUMN IF NOT EXISTS status_user TEXT NOT NULL DEFAULT 'Active'
    CHECK (status_user IN ('Active', 'Inactive'));
