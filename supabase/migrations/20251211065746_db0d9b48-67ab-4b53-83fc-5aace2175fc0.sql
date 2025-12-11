-- Create user roles enum
CREATE TYPE public.user_role AS ENUM ('public', 'ngo', 'government', 'first_responder', 'donor', 'researcher');

-- Create profiles table
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT,
  full_name TEXT,
  role user_role NOT NULL DEFAULT 'public',
  organization TEXT,
  phone TEXT,
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view all profiles" ON public.profiles FOR SELECT USING (true);
CREATE POLICY "Users can update their own profile" ON public.profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users can insert their own profile" ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);

-- Create function to handle new user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, role, organization)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', ''),
    COALESCE((NEW.raw_user_meta_data->>'role')::user_role, 'public'),
    COALESCE(NEW.raw_user_meta_data->>'organization', '')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

-- Create trigger for new user signup
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Create case status enum
CREATE TYPE public.case_status AS ENUM ('pending', 'under_review', 'verified', 'filed', 'resolved', 'rejected');

-- Create case priority enum
CREATE TYPE public.case_priority AS ENUM ('low', 'medium', 'high', 'critical');

-- Create legal cases table
CREATE TABLE public.legal_cases (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  location TEXT NOT NULL,
  latitude DOUBLE PRECISION,
  longitude DOUBLE PRECISION,
  category TEXT NOT NULL,
  status case_status DEFAULT 'pending',
  priority case_priority DEFAULT 'medium',
  evidence_urls TEXT[],
  votes_count INTEGER DEFAULT 0,
  is_anonymous BOOLEAN DEFAULT false,
  assigned_to UUID REFERENCES auth.users(id),
  filed_at TIMESTAMP WITH TIME ZONE,
  resolved_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE public.legal_cases ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view cases" ON public.legal_cases FOR SELECT USING (true);
CREATE POLICY "Authenticated users can create cases" ON public.legal_cases FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "Case owners and officials can update" ON public.legal_cases FOR UPDATE USING (
  auth.uid() = user_id OR 
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('ngo', 'government', 'first_responder'))
);

-- Create case votes table
CREATE TABLE public.case_votes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  case_id UUID REFERENCES public.legal_cases(id) ON DELETE CASCADE,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(case_id, user_id)
);

ALTER TABLE public.case_votes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view votes" ON public.case_votes FOR SELECT USING (true);
CREATE POLICY "Authenticated users can vote" ON public.case_votes FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can remove their vote" ON public.case_votes FOR DELETE USING (auth.uid() = user_id);

-- Create case reviews table
CREATE TABLE public.case_reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  case_id UUID REFERENCES public.legal_cases(id) ON DELETE CASCADE,
  reviewer_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  review_type TEXT NOT NULL, -- 'ngo' or 'government'
  decision TEXT NOT NULL, -- 'approve', 'reject', 'needs_info'
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE public.case_reviews ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view reviews" ON public.case_reviews FOR SELECT USING (true);
CREATE POLICY "Officials can create reviews" ON public.case_reviews FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('ngo', 'government'))
);

-- Create environmental reports table
CREATE TABLE public.environmental_reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  report_type TEXT NOT NULL, -- 'pollution', 'flood', 'fire', 'chemical_leak', 'other'
  location TEXT NOT NULL,
  latitude DOUBLE PRECISION,
  longitude DOUBLE PRECISION,
  severity case_priority DEFAULT 'medium',
  status case_status DEFAULT 'pending',
  evidence_urls TEXT[],
  is_anonymous BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE public.environmental_reports ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view reports" ON public.environmental_reports FOR SELECT USING (true);
CREATE POLICY "Authenticated users can create reports" ON public.environmental_reports FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "Report owners and officials can update" ON public.environmental_reports FOR UPDATE USING (
  auth.uid() = user_id OR 
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('ngo', 'government', 'first_responder'))
);

-- Create donations table
CREATE TABLE public.donations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  donor_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  amount DECIMAL(10,2) NOT NULL,
  currency TEXT DEFAULT 'USD',
  donation_type TEXT NOT NULL, -- 'money', 'supplies', 'volunteer_time'
  cause TEXT,
  case_id UUID REFERENCES public.legal_cases(id),
  status TEXT DEFAULT 'pending', -- 'pending', 'completed', 'refunded'
  transaction_id TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE public.donations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Donors can view their donations" ON public.donations FOR SELECT USING (auth.uid() = donor_id OR EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('ngo', 'government')));
CREATE POLICY "Authenticated users can donate" ON public.donations FOR INSERT WITH CHECK (auth.uid() = donor_id);

-- Create alerts table
CREATE TABLE public.alerts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  alert_type TEXT NOT NULL, -- 'flood', 'fire', 'pollution', 'earthquake', 'chemical'
  severity case_priority DEFAULT 'medium',
  location TEXT NOT NULL,
  latitude DOUBLE PRECISION,
  longitude DOUBLE PRECISION,
  radius_km INTEGER DEFAULT 10,
  is_active BOOLEAN DEFAULT true,
  created_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  expires_at TIMESTAMP WITH TIME ZONE
);

ALTER TABLE public.alerts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view alerts" ON public.alerts FOR SELECT USING (true);
CREATE POLICY "Officials can create alerts" ON public.alerts FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('government', 'first_responder'))
);
CREATE POLICY "Officials can update alerts" ON public.alerts FOR UPDATE USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('government', 'first_responder'))
);

-- Create SMS notifications log table
CREATE TABLE public.sms_notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id),
  phone TEXT NOT NULL,
  message TEXT NOT NULL,
  status TEXT DEFAULT 'pending', -- 'pending', 'sent', 'failed'
  alert_id UUID REFERENCES public.alerts(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE public.sms_notifications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their notifications" ON public.sms_notifications FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "System can create notifications" ON public.sms_notifications FOR INSERT WITH CHECK (true);

-- Create function to update votes count
CREATE OR REPLACE FUNCTION update_case_votes_count()
RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    UPDATE legal_cases SET votes_count = votes_count + 1 WHERE id = NEW.case_id;
  ELSIF TG_OP = 'DELETE' THEN
    UPDATE legal_cases SET votes_count = votes_count - 1 WHERE id = OLD.case_id;
  END IF;
  RETURN NULL;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER update_votes_count
  AFTER INSERT OR DELETE ON case_votes
  FOR EACH ROW EXECUTE FUNCTION update_case_votes_count();

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Add updated_at triggers
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER update_legal_cases_updated_at BEFORE UPDATE ON legal_cases FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER update_environmental_reports_updated_at BEFORE UPDATE ON environmental_reports FOR EACH ROW EXECUTE FUNCTION update_updated_at();