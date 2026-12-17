-- Tambah kolom slug_id pada Admin_Ely_Product untuk URL detail product yang aman
-- Tidak usah di jalankan 

CREATE OR REPLACE FUNCTION slugify_nama_barang(input TEXT)
RETURNS TEXT AS $$
DECLARE
  result TEXT;
BEGIN
  result := lower(trim(input));
  result := regexp_replace(result, '[^a-z0-9\s-]', '', 'g');
  result := regexp_replace(result, '\s+', '-', 'g');
  result := regexp_replace(result, '-+', '-', 'g');
  result := trim(both '-' from result);

  IF result = '' OR result IS NULL THEN
    result := 'product';
  END IF;

  RETURN left(result, 80);
END;
$$ LANGUAGE plpgsql IMMUTABLE;

ALTER TABLE "Admin_Ely_Product"
  ADD COLUMN IF NOT EXISTS slug_id TEXT;

UPDATE "Admin_Ely_Product"
SET slug_id = slugify_nama_barang(nama_barang) || '-' || substr(md5(product_id), 1, 5)
WHERE slug_id IS NULL OR slug_id = '';

ALTER TABLE "Admin_Ely_Product"
  ALTER COLUMN slug_id SET NOT NULL;

CREATE UNIQUE INDEX IF NOT EXISTS idx_admin_ely_product_slug_id
  ON "Admin_Ely_Product"(slug_id);

ALTER TABLE "Admin_Ely_Product"
  ADD CONSTRAINT admin_ely_product_slug_id_length
  CHECK (char_length(slug_id) <= 120);
