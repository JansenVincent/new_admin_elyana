-- Tabel purchase order (PO)
CREATE TABLE IF NOT EXISTS "Admin_Ely_PO" (
  po_id TEXT PRIMARY KEY NOT NULL,
  nomor_po TEXT NOT NULL CHECK (char_length(nomor_po) <= 50),
  cust_id TEXT NOT NULL REFERENCES "Admin_Ely_Customer"(cust_id) ON DELETE RESTRICT,
  toko_id TEXT NOT NULL REFERENCES "Admin_Ely_Toko"(toko_id) ON DELETE RESTRICT,
  pemilik_id TEXT NOT NULL REFERENCES "Admin_Ely_Pemilik"(pemilik_id) ON DELETE RESTRICT,
  pengiriman TEXT CHECK (pengiriman IS NULL OR char_length(pengiriman) <= 25),
  tanggal_insert TIMESTAMP NOT NULL DEFAULT date_trunc('second', (now() AT TIME ZONE 'Asia/Jakarta')),
  status_po TEXT NOT NULL DEFAULT 'Available'
    CHECK (status_po IN ('Available', 'Not Available'))
);

CREATE OR REPLACE FUNCTION generate_admin_ely_po_id()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.po_id IS NULL OR NEW.po_id = '' THEN
    NEW.po_id := 'po_' || gen_random_uuid()::text;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS set_admin_ely_po_id ON "Admin_Ely_PO";

CREATE TRIGGER set_admin_ely_po_id
BEFORE INSERT ON "Admin_Ely_PO"
FOR EACH ROW
EXECUTE FUNCTION generate_admin_ely_po_id();
