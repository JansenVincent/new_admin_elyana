-- Keamanan Admin_Ely_PO: RLS + cabut akses langsung dari browser

ALTER TABLE "Admin_Ely_PO" ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON "Admin_Ely_PO" FROM anon;
REVOKE ALL ON "Admin_Ely_PO" FROM authenticated;
