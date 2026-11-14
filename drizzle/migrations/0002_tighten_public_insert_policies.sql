DROP POLICY IF EXISTS "Anyone can submit an inquiry" ON public.tour_inquiries;
CREATE POLICY "Anyone can submit an inquiry" ON public.tour_inquiries FOR INSERT TO anon, authenticated
WITH CHECK (
  status = 'new' AND internal_notes IS NULL
  AND length(btrim(name)) BETWEEN 1 AND 200
  AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' AND length(email) <= 255
  AND length(tour_slug) BETWEEN 1 AND 120
  AND party_size BETWEEN 1 AND 50
  AND (whatsapp IS NULL OR length(whatsapp) <= 40)
  AND (preferred_dates IS NULL OR length(preferred_dates) <= 200)
  AND (dietary_needs IS NULL OR length(dietary_needs) <= 1000)
  AND (special_requests IS NULL OR length(special_requests) <= 4000)
);

DROP POLICY IF EXISTS "Anyone can submit a bespoke request" ON public.bespoke_trip_requests;
CREATE POLICY "Anyone can submit a bespoke request" ON public.bespoke_trip_requests FOR INSERT TO anon, authenticated
WITH CHECK (
  status = 'new' AND internal_notes IS NULL
  AND length(btrim(name)) BETWEEN 1 AND 200
  AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' AND length(email) <= 255
  AND party_size BETWEEN 1 AND 50
  AND (whatsapp IS NULL OR length(whatsapp) <= 40)
  AND (notes IS NULL OR length(notes) <= 4000)
  AND cardinality(travel_styles) <= 20 AND cardinality(dietary) <= 20
);

DROP POLICY IF EXISTS "Anyone can send a contact message" ON public.contact_messages;
CREATE POLICY "Anyone can send a contact message" ON public.contact_messages FOR INSERT TO anon, authenticated
WITH CHECK (
  status = 'new' AND internal_notes IS NULL
  AND length(btrim(name)) BETWEEN 1 AND 200
  AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' AND length(email) <= 255
  AND length(btrim(message)) BETWEEN 1 AND 5000
  AND (whatsapp IS NULL OR length(whatsapp) <= 40)
  AND (subject IS NULL OR length(subject) <= 300)
);