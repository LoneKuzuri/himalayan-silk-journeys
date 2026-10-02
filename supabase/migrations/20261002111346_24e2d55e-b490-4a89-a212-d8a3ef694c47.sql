CREATE TABLE public.tour_inquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tour_slug text NOT NULL,
  name text NOT NULL CHECK (char_length(name) BETWEEN 1 AND 100),
  email text NOT NULL CHECK (char_length(email) BETWEEN 3 AND 255),
  whatsapp text CHECK (char_length(whatsapp) <= 30),
  departure_date date,
  preferred_dates text CHECK (char_length(preferred_dates) <= 200),
  party_size integer NOT NULL DEFAULT 2 CHECK (party_size BETWEEN 1 AND 20),
  dietary_needs text CHECK (char_length(dietary_needs) <= 500),
  special_requests text CHECK (char_length(special_requests) <= 2000),
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.tour_inquiries TO anon, authenticated;
GRANT ALL ON public.tour_inquiries TO service_role;
ALTER TABLE public.tour_inquiries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can submit an inquiry" ON public.tour_inquiries FOR INSERT TO anon, authenticated WITH CHECK (true);