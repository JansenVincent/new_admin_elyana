-- Tabel pemilik toko
CREATE TABLE IF NOT EXISTS "Admin_Ely_Pemilik" (
  pemilik_id TEXT PRIMARY KEY NOT NULL,
  nama_pemilik TEXT NOT NULL CHECK (char_length(nama_pemilik) <= 50),
  nomor_whatsapp TEXT CHECK (nomor_whatsapp IS NULL OR char_length(nomor_whatsapp) <= 20),
  nama_bank TEXT NOT NULL CHECK (char_length(nama_bank) <= 35),
  nomor_rekening TEXT NOT NULL CHECK (char_length(nomor_rekening) <= 15)
);

CREATE OR REPLACE FUNCTION generate_admin_ely_pemilik_id()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.pemilik_id IS NULL OR NEW.pemilik_id = '' THEN
    NEW.pemilik_id := 'pemilik_' || gen_random_uuid()::text;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS set_admin_ely_pemilik_id ON "Admin_Ely_Pemilik";

CREATE TRIGGER set_admin_ely_pemilik_id
BEFORE INSERT ON "Admin_Ely_Pemilik"
FOR EACH ROW
EXECUTE FUNCTION generate_admin_ely_pemilik_id();

INSERT INTO "Admin_Ely_Pemilik" (nama_pemilik, nomor_whatsapp, nama_bank, nomor_rekening)
VALUES (
  'Elyana',
  '0811-1780-388',
  'BCA (Cab: Muara Karang - Jakarta)',
  '0690656388'
);
