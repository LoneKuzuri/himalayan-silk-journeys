CREATE TABLE public.bespoke_trip_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  travel_styles text[] NOT NULL DEFAULT '{}',
  duration_min integer,
  duration_max integer,
  travel_month text CHECK (char_length(travel_month) <= 30),
  party_size integer NOT NULL DEFAULT 2 CHECK (party_size BETWEEN 1 AND 30),
  budget_tier text CHECK (char_length(budget_tier) <= 30),
  dietary text[] NOT NULL DEFAULT '{}',
  heli_upgrade boolean NOT NULL DEFAULT false,
  specialist_guide boolean NOT NULL DEFAULT false,
  fitness_level text CHECK (char_length(fitness_level) <= 30),
  name text NOT NULL CHECK (char_length(name) BETWEEN 1 AND 100),
  email text NOT NULL CHECK (char_length(email) BETWEEN 3 AND 255),
  whatsapp text CHECK (char_length(whatsapp) <= 30),
  notes text CHECK (char_length(notes) <= 2000),
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.bespoke_trip_requests TO anon, authenticated;
GRANT ALL ON public.bespoke_trip_requests TO service_role;
ALTER TABLE public.bespoke_trip_requests ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can submit a bespoke request" ON public.bespoke_trip_requests FOR INSERT TO anon, authenticated WITH CHECK (true);