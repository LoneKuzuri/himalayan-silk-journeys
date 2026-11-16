CREATE TABLE public.demo_payments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reference text NOT NULL,
  tour_slug text NOT NULL,
  name text NOT NULL,
  email text NOT NULL,
  guests integer NOT NULL DEFAULT 1,
  departure_date date,
  amount_usd numeric NOT NULL,
  currency text NOT NULL DEFAULT 'USD',
  card_brand text,
  card_last4 text,
  status text NOT NULL DEFAULT 'succeeded',
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.demo_payments TO anon, authenticated;
GRANT SELECT ON public.demo_payments TO authenticated;
GRANT ALL ON public.demo_payments TO service_role;
ALTER TABLE public.demo_payments ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins read payments" ON public.demo_payments FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Anyone records a test payment" ON public.demo_payments FOR INSERT TO anon, authenticated WITH CHECK (
  status IN ('succeeded','failed') AND length(btrim(name)) BETWEEN 1 AND 200
  AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' AND length(email) <= 255
  AND guests BETWEEN 1 AND 50 AND amount_usd > 0 AND amount_usd < 1000000
  AND length(reference) BETWEEN 4 AND 40 AND length(tour_slug) BETWEEN 1 AND 120
  AND (card_last4 IS NULL OR card_last4 ~ '^[0-9]{4}$') AND (card_brand IS NULL OR length(card_brand) <= 20)
  AND length(currency) <= 5);