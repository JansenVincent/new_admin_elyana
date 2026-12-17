-- Tabel surat jalan
CREATE TABLE IF NOT EXISTS "Admin_Ely_Surat_Jalan" (
  sj_id TEXT PRIMARY KEY NOT NULL,
  po_id TEXT NOT NULL REFERENCES "Admin_Ely_PO"(po_id) ON DELETE RESTRICT,
  nomor_sj TEXT NOT NULL CHECK (char_length(nomor_sj) <= 20),
  tanggal_sj DATE NOT NULL,
  tanggal_insert TIMESTAMP NOT NULL DEFAULT date_trunc('second', (now() AT TIME ZONE 'Asia/Jakarta'))
);

CREATE OR REPLACE FUNCTION generate_admin_ely_sj_id()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.sj_id IS NULL OR NEW.sj_id = '' THEN
    NEW.sj_id := 'sj_' || gen_random_uuid()::text;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS set_admin_ely_sj_id ON "Admin_Ely_Surat_Jalan";

CREATE TRIGGER set_admin_ely_sj_id
BEFORE INSERT ON "Admin_Ely_Surat_Jalan"
FOR EACH ROW
EXECUTE FUNCTION generate_admin_ely_sj_id();
