-- Tabel invoice
CREATE TABLE IF NOT EXISTS "Admin_Ely_Invoice" (
  invoice_id TEXT PRIMARY KEY NOT NULL,
  po_id TEXT NOT NULL REFERENCES "Admin_Ely_PO"(po_id) ON DELETE RESTRICT,
  tanggal_invoice DATE NOT NULL,
  invoice_no TEXT NOT NULL CHECK (char_length(invoice_no) <= 20),
  tanggal_jatuh_tempo DATE NOT NULL,
  total_harga DECIMAL(15, 2) NOT NULL,
  total_barang INTEGER NOT NULL,
  tanggal_insert TIMESTAMP NOT NULL DEFAULT date_trunc('second', (now() AT TIME ZONE 'Asia/Jakarta'))
);

CREATE OR REPLACE FUNCTION generate_admin_ely_invoice_id()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.invoice_id IS NULL OR NEW.invoice_id = '' THEN
    NEW.invoice_id := 'invoice_' || gen_random_uuid()::text;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS set_admin_ely_invoice_id ON "Admin_Ely_Invoice";

CREATE TRIGGER set_admin_ely_invoice_id
BEFORE INSERT ON "Admin_Ely_Invoice"
FOR EACH ROW
EXECUTE FUNCTION generate_admin_ely_invoice_id();
