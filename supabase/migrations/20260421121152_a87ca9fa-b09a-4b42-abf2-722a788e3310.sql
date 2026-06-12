-- Districts table for Sindh
CREATE TABLE public.sindh_districts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  division TEXT NOT NULL,
  district TEXT NOT NULL UNIQUE,
  city TEXT NOT NULL,
  population BIGINT NOT NULL DEFAULT 0,
  area_km2 NUMERIC NOT NULL DEFAULT 0,
  yoy_growth NUMERIC NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.sindh_districts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Districts are publicly viewable"
  ON public.sindh_districts FOR SELECT
  USING (true);

-- Establishment counts per district per category
CREATE TABLE public.establishment_counts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  district_id UUID NOT NULL REFERENCES public.sindh_districts(id) ON DELETE CASCADE,
  category TEXT NOT NULL,
  count INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (district_id, category)
);

ALTER TABLE public.establishment_counts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Establishment counts are publicly viewable"
  ON public.establishment_counts FOR SELECT
  USING (true);

CREATE INDEX idx_establishment_counts_district ON public.establishment_counts(district_id);
CREATE INDEX idx_establishment_counts_category ON public.establishment_counts(category);
CREATE INDEX idx_sindh_districts_division ON public.sindh_districts(division);