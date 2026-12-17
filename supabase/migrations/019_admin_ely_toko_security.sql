-- Keamanan Admin_Ely_Toko: RLS + cabut akses langsung dari browser

ALTER TABLE "Admin_Ely_Toko" ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON "Admin_Ely_Toko" FROM anon;
REVOKE ALL ON "Admin_Ely_Toko" FROM authenticated;
