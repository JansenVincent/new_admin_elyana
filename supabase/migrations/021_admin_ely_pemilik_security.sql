-- Keamanan Admin_Ely_Pemilik: RLS + cabut akses langsung dari browser

ALTER TABLE "Admin_Ely_Pemilik" ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON "Admin_Ely_Pemilik" FROM anon;
REVOKE ALL ON "Admin_Ely_Pemilik" FROM authenticated;
