-- Tabel detail penjualan per PO
CREATE TABLE IF NOT EXISTS "Admin_Ely_Detail_Penjualan" (
  jual_detail_id TEXT PRIMARY KEY NOT NULL,
  po_id TEXT NOT NULL REFERENCES "Admin_Ely_PO"(po_id) ON DELETE RESTRICT,
  product_id TEXT NOT NULL REFERENCES "Admin_Ely_Product"(product_id) ON DELETE RESTRICT,
  harga_satuan_id TEXT NOT NULL REFERENCES "Admin_Ely_Harga"(harga_id) ON DELETE RESTRICT,
  kuantitas_beli INTEGER NOT NULL
);

CREATE OR REPLACE FUNCTION generate_admin_ely_jual_detail_id()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.jual_detail_id IS NULL OR NEW.jual_detail_id = '' THEN
    NEW.jual_detail_id := 'jual_' || gen_random_uuid()::text;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS set_admin_ely_jual_detail_id ON "Admin_Ely_Detail_Penjualan";

CREATE TRIGGER set_admin_ely_jual_detail_id
BEFORE INSERT ON "Admin_Ely_Detail_Penjualan"
FOR EACH ROW
EXECUTE FUNCTION generate_admin_ely_jual_detail_id();
