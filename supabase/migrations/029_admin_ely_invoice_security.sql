-- Keamanan Admin_Ely_Invoice: RLS + cabut akses langsung dari browser

ALTER TABLE "Admin_Ely_Invoice" ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON "Admin_Ely_Invoice" FROM anon;
REVOKE ALL ON "Admin_Ely_Invoice" FROM authenticated;
