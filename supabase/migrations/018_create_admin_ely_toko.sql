-- Tabel toko
CREATE TABLE IF NOT EXISTS "Admin_Ely_Toko" (
  toko_id TEXT PRIMARY KEY NOT NULL,
  nama_toko TEXT NOT NULL CHECK (char_length(nama_toko) <= 50),
  keterangan_toko TEXT CHECK (keterangan_toko IS NULL OR char_length(keterangan_toko) <= 100),
  alamat_toko TEXT NOT NULL CHECK (char_length(alamat_toko) <= 130)
);

CREATE OR REPLACE FUNCTION generate_admin_ely_toko_id()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.toko_id IS NULL OR NEW.toko_id = '' THEN
    NEW.toko_id := 'toko_' || gen_random_uuid()::text;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS set_admin_ely_toko_id ON "Admin_Ely_Toko";

CREATE TRIGGER set_admin_ely_toko_id
BEFORE INSERT ON "Admin_Ely_Toko"
FOR EACH ROW
EXECUTE FUNCTION generate_admin_ely_toko_id();

INSERT INTO "Admin_Ely_Toko" (nama_toko, keterangan_toko, alamat_toko)
VALUES (
  'WIRA MAKMUR AKSESORIS',
  'Importir ATK Fancy, Aksesoris, Mainan',
  'Ruko Mutiara Taman Palem Blok C19 No.10, Jakarta Barat 11730'
);
