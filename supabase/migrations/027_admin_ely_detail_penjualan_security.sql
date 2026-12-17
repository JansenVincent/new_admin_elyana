-- Keamanan Admin_Ely_Detail_Penjualan: RLS + cabut akses langsung dari browser

ALTER TABLE "Admin_Ely_Detail_Penjualan" ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON "Admin_Ely_Detail_Penjualan" FROM anon;
REVOKE ALL ON "Admin_Ely_Detail_Penjualan" FROM authenticated;
