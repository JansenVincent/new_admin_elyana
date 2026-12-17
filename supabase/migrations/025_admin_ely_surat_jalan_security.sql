-- Keamanan Admin_Ely_Surat_Jalan: RLS + cabut akses langsung dari browser

ALTER TABLE "Admin_Ely_Surat_Jalan" ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON "Admin_Ely_Surat_Jalan" FROM anon;
REVOKE ALL ON "Admin_Ely_Surat_Jalan" FROM authenticated;
