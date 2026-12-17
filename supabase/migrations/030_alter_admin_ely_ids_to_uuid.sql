-- Migrasi ID generator dari sequence ke gen_random_uuid()
-- Jalankan script ini jika database sudah memakai migrasi lama berbasis sequence.
-- Data ID yang sudah ada tidak diubah; hanya generator ID baru untuk insert berikutnya.

CREATE OR REPLACE FUNCTION generate_admin_ely_login_user_id()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.user_id IS NULL OR NEW.user_id = '' THEN
    NEW.user_id := 'user_' || gen_random_uuid()::text;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION generate_admin_ely_customer_id()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.cust_id IS NULL OR NEW.cust_id = '' THEN
    NEW.cust_id := 'cust_' || gen_random_uuid()::text;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION generate_admin_ely_product_id()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.product_id IS NULL OR NEW.product_id = '' THEN
    NEW.product_id := 'product_' || gen_random_uuid()::text;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION generate_admin_ely_masuk_id()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.masuk_id IS NULL OR NEW.masuk_id = '' THEN
    NEW.masuk_id := 'masuk_' || gen_random_uuid()::text;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION generate_admin_ely_harga_id()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.harga_id IS NULL OR NEW.harga_id = '' THEN
    NEW.harga_id := 'harga_' || gen_random_uuid()::text;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION generate_admin_ely_hist_harga_id()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.hist_harga_id IS NULL OR NEW.hist_harga_id = '' THEN
    NEW.hist_harga_id := 'hist_harga_' || gen_random_uuid()::text;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION generate_admin_ely_keluar_id()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.keluar_id IS NULL OR NEW.keluar_id = '' THEN
    NEW.keluar_id := 'keluar_' || gen_random_uuid()::text;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP SEQUENCE IF EXISTS admin_ely_login_user_id_seq;
DROP SEQUENCE IF EXISTS admin_ely_customer_id_seq;
DROP SEQUENCE IF EXISTS admin_ely_product_id_seq;
DROP SEQUENCE IF EXISTS admin_ely_masuk_id_seq;
DROP SEQUENCE IF EXISTS admin_ely_harga_id_seq;
DROP SEQUENCE IF EXISTS admin_ely_hist_harga_id_seq;
DROP SEQUENCE IF EXISTS admin_ely_keluar_id_seq;
