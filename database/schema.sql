-- Haven & Hue PostgreSQL schema (Neon). Money in kobo (integer) to avoid float errors.
CREATE EXTENSION IF NOT EXISTS btree_gist;
CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE apartment_categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL, name text NOT NULL, bedrooms int NOT NULL,
  description text, max_guests int, -- NULL until confirmed
  base_price_kobo bigint NOT NULL, original_price_kobo bigint, -- NULL = no discount shown
  is_active boolean NOT NULL DEFAULT true, created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE apartment_units (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id uuid NOT NULL REFERENCES apartment_categories(id),
  label text NOT NULL, is_active boolean NOT NULL DEFAULT true
);
CREATE TABLE amenities (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), name text UNIQUE NOT NULL, icon text, is_confirmed boolean NOT NULL DEFAULT false);
CREATE TABLE category_amenities (category_id uuid REFERENCES apartment_categories(id), amenity_id uuid REFERENCES amenities(id), PRIMARY KEY(category_id, amenity_id));
CREATE TABLE media_assets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(), category_id uuid REFERENCES apartment_categories(id),
  kind text NOT NULL CHECK (kind IN ('photo','video')), r2_key text NOT NULL, alt_text text,
  sort_order int NOT NULL DEFAULT 0, is_hero boolean NOT NULL DEFAULT false, created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE nightly_rates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(), category_id uuid NOT NULL REFERENCES apartment_categories(id),
  stay_date date NOT NULL, price_kobo bigint NOT NULL, min_stay int, note text,
  UNIQUE(category_id, stay_date)
);
CREATE TABLE promotions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(), category_id uuid REFERENCES apartment_categories(id),
  name text NOT NULL, percent_off numeric(5,2), starts_on date NOT NULL, ends_on date NOT NULL, is_active boolean NOT NULL DEFAULT true
);
CREATE TABLE availability_blocks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(), unit_id uuid NOT NULL REFERENCES apartment_units(id),
  starts_on date NOT NULL, ends_on date NOT NULL, reason text, CHECK (ends_on > starts_on)
);
CREATE TABLE guests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(), full_name text NOT NULL, email text NOT NULL,
  phone text, created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE reservations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reference text UNIQUE NOT NULL, -- e.g. HH-000123
  unit_id uuid NOT NULL REFERENCES apartment_units(id),
  guest_id uuid NOT NULL REFERENCES guests(id),
  check_in date NOT NULL, check_out date NOT NULL, guests_count int NOT NULL CHECK (guests_count > 0),
  status text NOT NULL CHECK (status IN ('hold','pending_payment','confirmed','cancelled','completed','refunded')),
  hold_expires_at timestamptz, subtotal_kobo bigint NOT NULL, fees_kobo bigint NOT NULL DEFAULT 0,
  tax_kobo bigint NOT NULL DEFAULT 0, total_kobo bigint NOT NULL, savings_kobo bigint NOT NULL DEFAULT 0,
  access_token_hash text NOT NULL, -- secure guest lookup; never expose raw token in DB
  internal_notes text, created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now(),
  CHECK (check_out > check_in),
  -- Physical double-booking prevention: same unit, overlapping [check_in, check_out), live statuses only.
  EXCLUDE USING gist (unit_id WITH =, daterange(check_in, check_out, '[)') WITH &&)
    WHERE (status IN ('hold','pending_payment','confirmed'))
);
CREATE TABLE reservation_nights (
  reservation_id uuid REFERENCES reservations(id) ON DELETE CASCADE, stay_date date NOT NULL,
  price_kobo bigint NOT NULL, PRIMARY KEY(reservation_id, stay_date)
);
CREATE TABLE payments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(), reservation_id uuid NOT NULL REFERENCES reservations(id),
  provider text NOT NULL DEFAULT 'paystack', provider_reference text UNIQUE NOT NULL,
  amount_kobo bigint NOT NULL, status text NOT NULL CHECK (status IN ('initialized','success','failed','abandoned','refunded')),
  channel text, raw_event jsonb, verified_at timestamptz, created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE refunds (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(), payment_id uuid NOT NULL REFERENCES payments(id),
  amount_kobo bigint NOT NULL, reason text, status text NOT NULL DEFAULT 'recorded', created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE notifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(), reservation_id uuid REFERENCES reservations(id),
  channel text NOT NULL CHECK (channel IN ('email','sms','whatsapp')), recipient text NOT NULL,
  template text NOT NULL, status text NOT NULL DEFAULT 'queued', attempts int NOT NULL DEFAULT 0,
  last_error text, sent_at timestamptz, created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE event_enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(), full_name text NOT NULL, email text, phone text,
  event_date date, event_type text, attendees int, requirements text,
  status text NOT NULL DEFAULT 'new' CHECK (status IN ('new','quoted','approved','declined')),
  quote_kobo bigint, created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE admins (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), email text UNIQUE NOT NULL, role text NOT NULL DEFAULT 'admin', created_at timestamptz NOT NULL DEFAULT now());
CREATE TABLE audit_logs (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), actor text, action text NOT NULL, entity text, entity_id text, details jsonb, created_at timestamptz NOT NULL DEFAULT now());
CREATE TABLE site_settings (key text PRIMARY KEY, value jsonb NOT NULL);

-- Seed confirmed facts only (provisional 1 unit each until inventory confirmed)
INSERT INTO apartment_categories (slug,name,bedrooms,base_price_kobo,original_price_kobo) VALUES
 ('one-bedroom','One-Bedroom Apartment',1,5000000,5800000),
 ('two-bedroom','Two-Bedroom Apartment',2,7000000,NULL);
INSERT INTO amenities (name,is_confirmed) VALUES
 ('24/7 electricity (solar + generator backup)',true),('Fast FibreX internet',true),
 ('Smart TV with Netflix',true),('Spacious compound & yard',true),('Barnawa — near Bridge Park & Space 2000',true);
