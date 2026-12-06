-- ══════════════════════════════════════════════════════════════════════
-- AiVRIC Learning — learner profiles, badges, XP, streaks, sharing, referrals
--
-- Run in Supabase → SQL Editor AFTER 20261206_learner_accounts.sql and
-- 20261206b_lock_legacy_credentials.sql. Safe to re-run.
--
--   user_profiles     + username, headline, bio, location, socials, theme,
--                       public-profile switch, referrer. Validated on write;
--                       learners can edit only the profile columns.
--   learn_progress    + created_at; completion time is kept from the first
--                       completion; every change logs a learning day.
--   learn_activity    one row per learner per UTC day they learned (streaks).
--   learn_badge_defs  the badge catalog (id, title, XP), mirrored by
--                       assets/learn/badges.js for the artwork.
--   learn_badges      badges earned. Awarded only by award_badges().
--   learn_shares      shares a learner made (counts toward the Ambassador badge).
--   storage: avatars  public bucket; each learner writes only their own folder.
--
--   my_profile()                 the signed-in learner's profile, stats, badges, certificates
--   get_public_profile(username) a public profile (only when the learner made it public)
--   username_available(name)     for the username field
--   award_badges()               evaluates every badge for the caller; returns new ones
--   record_share(kind, ref, ch)  logs a share (rate limited)
--   claim_referral(username)     records who invited the caller (once, new accounts only)
-- ══════════════════════════════════════════════════════════════════════

-- ── 1. Profile fields ─────────────────────────────────────────────────
ALTER TABLE public.user_profiles
  ADD COLUMN IF NOT EXISTS username     TEXT,
  ADD COLUMN IF NOT EXISTS headline     TEXT,
  ADD COLUMN IF NOT EXISTS bio          TEXT,
  ADD COLUMN IF NOT EXISTS location     TEXT,
  ADD COLUMN IF NOT EXISTS website      TEXT,
  ADD COLUMN IF NOT EXISTS linkedin     TEXT,
  ADD COLUMN IF NOT EXISTS x_handle     TEXT,
  ADD COLUMN IF NOT EXISTS github       TEXT,
  ADD COLUMN IF NOT EXISTS theme        TEXT    NOT NULL DEFAULT 'aurora',
  ADD COLUMN IF NOT EXISTS is_public    BOOLEAN NOT NULL DEFAULT FALSE,
  ADD COLUMN IF NOT EXISTS show_courses BOOLEAN NOT NULL DEFAULT TRUE,
  ADD COLUMN IF NOT EXISTS referred_by  UUID    REFERENCES auth.users(id) ON DELETE SET NULL;

CREATE UNIQUE INDEX IF NOT EXISTS user_profiles_username_key ON public.user_profiles (username) WHERE username IS NOT NULL;
CREATE INDEX IF NOT EXISTS user_profiles_referred_by_idx ON public.user_profiles (referred_by) WHERE referred_by IS NOT NULL;

CREATE OR REPLACE FUNCTION public._is_reserved_username(p TEXT) RETURNS BOOLEAN
LANGUAGE sql IMMUTABLE SET search_path = public AS $$
  SELECT p = ANY (ARRAY['admin','administrator','aivric','academy','support','help','root','api','account','accounts',
    'profile','profiles','u','share','certificate','certificates','verify','login','logout','signin','signup','settings',
    'staff','team','official','security','null','undefined','me','you','learner','learning','system','moderator','owner']);
$$;

-- Normalize and validate every profile write that comes from a learner.
CREATE OR REPLACE FUNCTION public.user_profiles_validate() RETURNS TRIGGER
LANGUAGE plpgsql SET search_path = public AS $$
DECLARE
  from_client BOOLEAN := current_user IN ('authenticated', 'anon');
  prefix TEXT := 'https://mvabdxypurmwunzhrlxm.supabase.co/storage/v1/object/public/avatars/' || NEW.id::TEXT || '/';
BEGIN
  -- trim text, empty → null
  NEW.display_name := NULLIF(btrim(regexp_replace(COALESCE(NEW.display_name, ''), '\s+', ' ', 'g')), '');
  NEW.username     := NULLIF(lower(btrim(COALESCE(NEW.username, ''))), '');
  NEW.headline     := NULLIF(btrim(COALESCE(NEW.headline, '')), '');
  NEW.bio          := NULLIF(btrim(COALESCE(NEW.bio, '')), '');
  NEW.company      := NULLIF(btrim(COALESCE(NEW.company, '')), '');
  NEW.job_role     := NULLIF(btrim(COALESCE(NEW.job_role, '')), '');
  NEW.location     := NULLIF(btrim(COALESCE(NEW.location, '')), '');
  NEW.website      := NULLIF(btrim(COALESCE(NEW.website, '')), '');
  NEW.linkedin     := NULLIF(btrim(COALESCE(NEW.linkedin, '')), '');
  NEW.x_handle     := NULLIF(ltrim(btrim(COALESCE(NEW.x_handle, '')), '@'), '');
  NEW.github       := NULLIF(ltrim(btrim(COALESCE(NEW.github, '')), '@'), '');
  NEW.updated_at   := NOW();

  IF NOT from_client THEN RETURN NEW; END IF;

  IF TG_OP = 'UPDATE' AND NEW.referred_by IS DISTINCT FROM OLD.referred_by THEN
    RAISE EXCEPTION 'The referrer is set by the sign-up link.' USING ERRCODE = '42501';
  END IF;
  IF char_length(NEW.display_name) > 80 THEN RAISE EXCEPTION 'Keep your name under 80 characters.' USING ERRCODE = '22001'; END IF;
  IF NEW.username IS NOT NULL THEN
    IF NEW.username !~ '^[a-z0-9][a-z0-9_]{1,22}[a-z0-9]$' THEN
      RAISE EXCEPTION 'Usernames are 3–24 letters, numbers or underscores, starting and ending with a letter or number.' USING ERRCODE = '22023';
    END IF;
    IF public._is_reserved_username(NEW.username) THEN RAISE EXCEPTION 'That username is reserved.' USING ERRCODE = '22023'; END IF;
  END IF;
  IF char_length(NEW.headline) > 120 THEN RAISE EXCEPTION 'Keep your headline under 120 characters.' USING ERRCODE = '22001'; END IF;
  IF char_length(NEW.bio) > 600 THEN RAISE EXCEPTION 'Keep your bio under 600 characters.' USING ERRCODE = '22001'; END IF;
  IF char_length(NEW.company) > 100 OR char_length(NEW.job_role) > 100 OR char_length(NEW.location) > 80 THEN
    RAISE EXCEPTION 'Organization and role are limited to 100 characters, location to 80.' USING ERRCODE = '22001';
  END IF;
  IF NEW.website IS NOT NULL AND (NEW.website !~* '^https?://[^\s/$.?#][^\s]*$' OR char_length(NEW.website) > 200) THEN
    RAISE EXCEPTION 'Your website must be a full link starting with https://' USING ERRCODE = '22023';
  END IF;
  IF NEW.linkedin IS NOT NULL AND NEW.linkedin !~* '^https://([a-z]{2,3}\.)?(www\.)?linkedin\.com/(in|pub|company)/[^\s]{2,150}$' THEN
    RAISE EXCEPTION 'Use your LinkedIn profile link, like https://www.linkedin.com/in/your-name' USING ERRCODE = '22023';
  END IF;
  IF NEW.x_handle IS NOT NULL AND NEW.x_handle !~ '^[A-Za-z0-9_]{1,15}$' THEN
    RAISE EXCEPTION 'X handles are up to 15 letters, numbers or underscores.' USING ERRCODE = '22023';
  END IF;
  IF NEW.github IS NOT NULL AND NEW.github !~ '^[A-Za-z0-9](?:[A-Za-z0-9-]{0,37}[A-Za-z0-9])?$' THEN
    RAISE EXCEPTION 'That is not a valid GitHub username.' USING ERRCODE = '22023';
  END IF;
  IF NEW.theme NOT IN ('aurora', 'cyan', 'violet', 'emerald', 'ember', 'graphite') THEN
    RAISE EXCEPTION 'Unknown profile theme.' USING ERRCODE = '22023';
  END IF;
  -- photos come only from the learner's own folder in the avatars bucket
  IF NEW.avatar_url IS NOT NULL AND (TG_OP = 'INSERT' OR NEW.avatar_url IS DISTINCT FROM OLD.avatar_url)
     AND left(NEW.avatar_url, char_length(prefix)) <> prefix THEN
    RAISE EXCEPTION 'Upload your photo from the profile page.' USING ERRCODE = '22023';
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS user_profiles_validate ON public.user_profiles;
CREATE TRIGGER user_profiles_validate BEFORE INSERT OR UPDATE ON public.user_profiles
  FOR EACH ROW EXECUTE FUNCTION public.user_profiles_validate();

-- Learners may write only the profile columns (not referred_by, created_at).
REVOKE INSERT, UPDATE ON public.user_profiles FROM anon, authenticated;
GRANT INSERT (id, display_name, company, job_role, preferred_path, avatar_url, username, headline, bio, location, website,
              linkedin, x_handle, github, theme, is_public, show_courses, updated_at) ON public.user_profiles TO authenticated;
GRANT UPDATE (id, display_name, company, job_role, preferred_path, avatar_url, username, headline, bio, location, website,
              linkedin, x_handle, github, theme, is_public, show_courses, updated_at) ON public.user_profiles TO authenticated;

-- ── 2. Progress timestamps and learning days ──────────────────────────
ALTER TABLE public.learn_progress ADD COLUMN IF NOT EXISTS created_at TIMESTAMPTZ NOT NULL DEFAULT NOW();

CREATE TABLE IF NOT EXISTS public.learn_activity (
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  day     DATE NOT NULL,
  PRIMARY KEY (user_id, day)
);
ALTER TABLE public.learn_activity ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "learn_activity: read own" ON public.learn_activity;
CREATE POLICY "learn_activity: read own" ON public.learn_activity FOR SELECT TO authenticated USING ((SELECT auth.uid()) = user_id);
REVOKE INSERT, UPDATE, DELETE, TRUNCATE ON public.learn_activity FROM anon, authenticated;

CREATE OR REPLACE FUNCTION public.learn_progress_touch() RETURNS TRIGGER
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF TG_OP = 'UPDATE' THEN
    NEW.created_at := OLD.created_at;
    IF OLD.done AND NEW.done THEN NEW.completed_at := OLD.completed_at; END IF;
  ELSE
    NEW.created_at := NOW();
  END IF;
  IF NEW.done THEN NEW.completed_at := LEAST(COALESCE(NEW.completed_at, NOW()), NOW()); ELSE NEW.completed_at := NULL; END IF;
  NEW.updated_at := NOW();
  IF TG_OP = 'INSERT' OR NEW.done IS DISTINCT FROM OLD.done OR NEW.answers IS DISTINCT FROM OLD.answers THEN
    INSERT INTO public.learn_activity (user_id, day) VALUES (NEW.user_id, (NOW() AT TIME ZONE 'utc')::DATE) ON CONFLICT DO NOTHING;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS learn_progress_touch ON public.learn_progress;
CREATE TRIGGER learn_progress_touch BEFORE INSERT OR UPDATE ON public.learn_progress
  FOR EACH ROW EXECUTE FUNCTION public.learn_progress_touch();

-- Backfill learning days from progress that already exists.
INSERT INTO public.learn_activity (user_id, day)
SELECT DISTINCT user_id, (COALESCE(completed_at, updated_at) AT TIME ZONE 'utc')::DATE FROM public.learn_progress
ON CONFLICT DO NOTHING;

-- ── 3. Badges ─────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.learn_badge_defs (
  badge_id TEXT PRIMARY KEY,
  title    TEXT    NOT NULL,
  xp       INTEGER NOT NULL,
  sort     INTEGER NOT NULL
);
ALTER TABLE public.learn_badge_defs ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.learn_badge_defs FROM anon, authenticated;

INSERT INTO public.learn_badge_defs (badge_id, title, xp, sort) VALUES
  ('first-steps',       'First Steps',        25,  1),
  ('on-a-roll',         'On a Roll',          50,  2),
  ('deep-diver',        'Deep Diver',         75,  3),
  ('course-closer',     'Course Closer',      50,  4),
  ('certified',         'Certified',         100,  5),
  ('flawless',          'Flawless',          100,  6),
  ('foundations-first', 'Foundations First',  75,  7),
  ('platform-pro',      'Platform Pro',      150,  8),
  ('ai-guardian',       'AI Guardian',        75,  9),
  ('triple-threat',     'Triple Threat',     150, 10),
  ('streak-3',          'Momentum',           50, 11),
  ('streak-7',          'Unstoppable',       100, 12),
  ('ambassador',        'Ambassador',         50, 13),
  ('connector',         'Connector',         100, 14),
  ('ready-to-be-found', 'Ready to Be Found',  25, 15),
  ('completionist',     'Completionist',     250, 16),
  ('grand-master',      'Grand Master',      400, 17)
ON CONFLICT (badge_id) DO UPDATE SET title = EXCLUDED.title, xp = EXCLUDED.xp, sort = EXCLUDED.sort;

CREATE TABLE IF NOT EXISTS public.learn_badges (
  user_id   UUID        NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  badge_id  TEXT        NOT NULL REFERENCES public.learn_badge_defs(badge_id) ON DELETE CASCADE,
  earned_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, badge_id)
);
ALTER TABLE public.learn_badges ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "learn_badges: read own" ON public.learn_badges;
CREATE POLICY "learn_badges: read own" ON public.learn_badges FOR SELECT TO authenticated USING ((SELECT auth.uid()) = user_id);
REVOKE INSERT, UPDATE, DELETE, TRUNCATE ON public.learn_badges FROM anon, authenticated;

-- ── 4. Shares ─────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.learn_shares (
  id         BIGINT      GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id    UUID        NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  kind       TEXT        NOT NULL CHECK (kind IN ('certificate', 'badge', 'profile', 'course')),
  ref        TEXT        CHECK (char_length(ref) <= 80),
  channel    TEXT        NOT NULL CHECK (channel IN ('linkedin', 'linkedin-cert', 'x', 'facebook', 'whatsapp', 'email', 'copy', 'download', 'native')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS learn_shares_user_idx ON public.learn_shares (user_id, created_at DESC);
ALTER TABLE public.learn_shares ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "learn_shares: read own" ON public.learn_shares;
CREATE POLICY "learn_shares: read own" ON public.learn_shares FOR SELECT TO authenticated USING ((SELECT auth.uid()) = user_id);
REVOKE INSERT, UPDATE, DELETE, TRUNCATE ON public.learn_shares FROM anon, authenticated;

-- ── 5. Stats (internal) ───────────────────────────────────────────────
-- XP: 10 per lesson, 2 per correct answer, 50 per finished course, 150 per certificate, plus badge XP.
-- Level L starts at 50·L·(L−1) XP: 0, 100, 300, 600, 1000, 1500, 2100, 2800, 3600, 4500 …
CREATE OR REPLACE FUNCTION public._learner_stats(p_uid UUID) RETURNS JSONB
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_courses JSONB; v_lessons INT; v_right INT; v_started INT; v_completed INT; v_certs INT; v_badge_xp INT;
  v_xp INT; v_level INT; v_cur INT := 0; v_best INT := 0; v_days JSONB; v_shares INT; v_refs INT; v_perfect INT;
BEGIN
  WITH pc AS (
    SELECT c.course_slug, c.title, c.pass_pct,
      (SELECT COUNT(*) FROM learn_lessons l WHERE l.course_slug = c.course_slug)::INT AS lessons,
      (SELECT COALESCE(SUM(cardinality(l.answer_key)), 0) FROM learn_lessons l WHERE l.course_slug = c.course_slug)::INT AS questions,
      COUNT(p.lesson_slug) FILTER (WHERE p.done)::INT AS done,
      COUNT(p.lesson_slug)::INT AS touched,
      COALESCE(SUM((SELECT COUNT(*) FROM generate_subscripts(l.answer_key, 1) i WHERE p.answers[i] = l.answer_key[i])), 0)::INT AS right_,
      MIN(p.created_at) AS started_at,
      MAX(p.completed_at) AS last_completed,
      MAX(p.updated_at) AS last_active
    FROM learn_courses c
    LEFT JOIN learn_lessons l ON l.course_slug = c.course_slug
    LEFT JOIN learn_progress p ON p.user_id = p_uid AND p.course_slug = l.course_slug AND p.lesson_slug = l.lesson_slug
    WHERE c.certifiable
    GROUP BY c.course_slug, c.title, c.pass_pct
  )
  SELECT
    COALESCE(jsonb_agg(jsonb_build_object(
      'slug', pc.course_slug, 'title', pc.title, 'lessons', pc.lessons, 'done', pc.done, 'questions', pc.questions,
      'right', pc.right_, 'score', CASE WHEN pc.questions > 0 THEN ROUND(100.0 * pc.right_ / pc.questions) END,
      'pass', pc.pass_pct, 'started_at', pc.started_at, 'last_active', pc.last_active,
      'completed_at', CASE WHEN pc.done = pc.lessons THEN pc.last_completed END,
      'certificate', (SELECT jsonb_build_object('id', lc.credential_id, 'issued_at', lc.issued_at, 'score', lc.score_pct)
                        FROM learn_certificates lc WHERE lc.user_id = p_uid AND lc.course_slug = pc.course_slug))
      ORDER BY pc.last_active DESC NULLS LAST, pc.title) FILTER (WHERE pc.touched > 0), '[]'::JSONB),
    COALESCE(SUM(pc.done), 0), COALESCE(SUM(pc.right_), 0),
    COUNT(*) FILTER (WHERE pc.touched > 0), COUNT(*) FILTER (WHERE pc.lessons > 0 AND pc.done = pc.lessons),
    COUNT(*) FILTER (WHERE pc.lessons > 0 AND pc.done = pc.lessons AND pc.right_ = pc.questions AND pc.questions > 0)
  INTO v_courses, v_lessons, v_right, v_started, v_completed, v_perfect
  FROM pc;

  SELECT COUNT(*) INTO v_certs FROM learn_certificates WHERE user_id = p_uid;
  SELECT COALESCE(SUM(d.xp), 0) INTO v_badge_xp FROM learn_badges b JOIN learn_badge_defs d USING (badge_id) WHERE b.user_id = p_uid;
  SELECT COUNT(*) INTO v_shares FROM learn_shares WHERE user_id = p_uid;
  -- a referral counts once the invited learner has completed a lesson
  SELECT COUNT(*) INTO v_refs FROM user_profiles up
   WHERE up.referred_by = p_uid AND EXISTS (SELECT 1 FROM learn_progress lp WHERE lp.user_id = up.id AND lp.done);

  -- streaks: islands of consecutive learning days
  WITH d AS (SELECT day, day - (ROW_NUMBER() OVER (ORDER BY day))::INT AS grp FROM learn_activity WHERE user_id = p_uid),
       isl AS (SELECT MIN(day) AS s, MAX(day) AS e, COUNT(*)::INT AS n FROM d GROUP BY grp)
  SELECT COALESCE(MAX(n), 0),
         COALESCE(MAX(n) FILTER (WHERE e >= (NOW() AT TIME ZONE 'utc')::DATE - 1), 0)
    INTO v_best, v_cur FROM isl;

  SELECT COALESCE(jsonb_agg(day ORDER BY day), '[]'::JSONB) INTO v_days
    FROM learn_activity WHERE user_id = p_uid AND day > (NOW() AT TIME ZONE 'utc')::DATE - 182;

  v_xp := 10 * v_lessons + 2 * v_right + 50 * v_completed + 150 * v_certs + v_badge_xp;
  v_level := FLOOR((1 + SQRT(1 + 8 * v_xp / 100.0)) / 2)::INT;

  RETURN jsonb_build_object(
    'xp', v_xp, 'level', v_level, 'level_floor', 50 * v_level * (v_level - 1), 'level_next', 50 * (v_level + 1) * v_level,
    'lessons_done', v_lessons, 'lessons_total', (SELECT COUNT(*) FROM learn_lessons), 'correct_answers', v_right,
    'courses_started', v_started, 'courses_completed', v_completed, 'courses_total', (SELECT COUNT(*) FROM learn_courses WHERE certifiable),
    'perfect_courses', v_perfect, 'certificates', v_certs, 'streak_current', v_cur, 'streak_best', v_best,
    'shares', v_shares, 'referrals', v_refs, 'activity', v_days, 'courses', v_courses);
END;
$$;
REVOKE ALL ON FUNCTION public._learner_stats(UUID) FROM PUBLIC, anon, authenticated;

CREATE OR REPLACE FUNCTION public._learner_badges(p_uid UUID) RETURNS JSONB
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT COALESCE(jsonb_agg(jsonb_build_object('id', b.badge_id, 'earned_at', b.earned_at) ORDER BY b.earned_at DESC), '[]'::JSONB)
  FROM learn_badges b WHERE b.user_id = p_uid;
$$;
REVOKE ALL ON FUNCTION public._learner_badges(UUID) FROM PUBLIC, anon, authenticated;

CREATE OR REPLACE FUNCTION public._learner_certificates(p_uid UUID) RETURNS JSONB
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT COALESCE(jsonb_agg(jsonb_build_object('id', c.credential_id, 'course', c.course_slug, 'title', c.course_title,
           'name', c.learner_name, 'score', c.score_pct, 'issued_at', c.issued_at) ORDER BY c.issued_at DESC), '[]'::JSONB)
  FROM learn_certificates c WHERE c.user_id = p_uid;
$$;
REVOKE ALL ON FUNCTION public._learner_certificates(UUID) FROM PUBLIC, anon, authenticated;

-- ── 6. Award badges ───────────────────────────────────────────────────
CREATE OR REPLACE FUNCTION public.award_badges()
RETURNS TABLE (badge_id TEXT, earned_at TIMESTAMPTZ)
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_uid UUID := auth.uid(); s JSONB; pr public.user_profiles; earned TEXT[] := '{}';
  certs TEXT[];
BEGIN
  IF v_uid IS NULL THEN RETURN; END IF;
  s := public._learner_stats(v_uid);
  SELECT ARRAY_AGG(course_slug) INTO certs FROM learn_certificates WHERE user_id = v_uid;
  certs := COALESCE(certs, '{}');
  SELECT * INTO pr FROM user_profiles WHERE id = v_uid;

  IF (s->>'lessons_done')::INT >= 1  THEN earned := array_append(earned, 'first-steps'); END IF;
  IF (s->>'lessons_done')::INT >= 5  THEN earned := array_append(earned, 'on-a-roll'); END IF;
  IF (s->>'lessons_done')::INT >= 15 THEN earned := array_append(earned, 'deep-diver'); END IF;
  IF (s->>'lessons_total')::INT > 0 AND (s->>'lessons_done')::INT >= (s->>'lessons_total')::INT THEN earned := array_append(earned, 'completionist'); END IF;
  IF (s->>'courses_completed')::INT >= 1 THEN earned := array_append(earned, 'course-closer'); END IF;
  IF (s->>'perfect_courses')::INT >= 1 THEN earned := array_append(earned, 'flawless'); END IF;
  IF cardinality(certs) >= 1 THEN earned := array_append(earned, 'certified'); END IF;
  IF cardinality(certs) >= 3 THEN earned := array_append(earned, 'triple-threat'); END IF;
  IF (s->>'courses_total')::INT > 0 AND cardinality(certs) >= (s->>'courses_total')::INT THEN earned := array_append(earned, 'grand-master'); END IF;
  IF 'grc-management' = ANY (certs) THEN earned := array_append(earned, 'foundations-first'); END IF;
  IF certs @> ARRAY['enterprise-vision', 'cloudsignals', 'riskops'] THEN earned := array_append(earned, 'platform-pro'); END IF;
  IF 'aisignals' = ANY (certs) THEN earned := array_append(earned, 'ai-guardian'); END IF;
  IF (s->>'streak_best')::INT >= 3 THEN earned := array_append(earned, 'streak-3'); END IF;
  IF (s->>'streak_best')::INT >= 7 THEN earned := array_append(earned, 'streak-7'); END IF;
  IF (s->>'shares')::INT >= 1 THEN earned := array_append(earned, 'ambassador'); END IF;
  IF (s->>'referrals')::INT >= 1 THEN earned := array_append(earned, 'connector'); END IF;
  IF pr.avatar_url IS NOT NULL AND pr.headline IS NOT NULL AND pr.company IS NOT NULL AND pr.username IS NOT NULL
     AND COALESCE(pr.linkedin, pr.x_handle, pr.github, pr.website) IS NOT NULL THEN earned := array_append(earned, 'ready-to-be-found'); END IF;

  RETURN QUERY
    INSERT INTO learn_badges AS lb (user_id, badge_id)
    SELECT v_uid, e FROM unnest(earned) AS e
    WHERE EXISTS (SELECT 1 FROM learn_badge_defs d WHERE d.badge_id = e)
    ON CONFLICT DO NOTHING
    RETURNING lb.badge_id, lb.earned_at;
END;
$$;
REVOKE ALL ON FUNCTION public.award_badges() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.award_badges() TO authenticated;

-- ── 7. The learner's own profile ──────────────────────────────────────
CREATE OR REPLACE FUNCTION public.my_profile() RETURNS JSONB
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
DECLARE v_uid UUID := auth.uid(); p JSONB;
BEGIN
  IF v_uid IS NULL THEN RETURN NULL; END IF;
  SELECT to_jsonb(up) - 'referred_by' INTO p FROM user_profiles up WHERE up.id = v_uid;
  RETURN jsonb_build_object(
    'profile', COALESCE(p, jsonb_build_object('id', v_uid)),
    'email', (SELECT email FROM auth.users WHERE id = v_uid),
    'joined', (SELECT created_at FROM auth.users WHERE id = v_uid),
    'stats', public._learner_stats(v_uid),
    'badges', public._learner_badges(v_uid),
    'certificates', public._learner_certificates(v_uid));
END;
$$;
REVOKE ALL ON FUNCTION public.my_profile() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.my_profile() TO authenticated;

-- ── 8. Public profiles ────────────────────────────────────────────────
CREATE OR REPLACE FUNCTION public.get_public_profile(p_username TEXT) RETURNS JSONB
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
DECLARE up public.user_profiles; s JSONB;
BEGIN
  SELECT * INTO up FROM user_profiles WHERE username = lower(btrim(p_username)) AND is_public;
  IF NOT FOUND THEN RETURN NULL; END IF;
  s := public._learner_stats(up.id);
  RETURN jsonb_build_object(
    'profile', jsonb_build_object('username', up.username, 'display_name', up.display_name, 'headline', up.headline, 'bio', up.bio,
       'company', up.company, 'job_role', up.job_role, 'location', up.location, 'website', up.website, 'linkedin', up.linkedin,
       'x_handle', up.x_handle, 'github', up.github, 'avatar_url', up.avatar_url, 'theme', up.theme, 'joined', up.created_at),
    'stats', (s - 'courses' - 'shares' - 'referrals' - 'activity') ||
       jsonb_build_object('courses', CASE WHEN up.show_courses THEN
         (SELECT COALESCE(jsonb_agg(c - 'right' - 'questions' - 'last_active'), '[]'::JSONB) FROM jsonb_array_elements(s->'courses') c)
         ELSE '[]'::JSONB END),
    'badges', public._learner_badges(up.id),
    'certificates', (SELECT COALESCE(jsonb_agg(c - 'name'), '[]'::JSONB) FROM jsonb_array_elements(public._learner_certificates(up.id)) c));
END;
$$;
GRANT EXECUTE ON FUNCTION public.get_public_profile(TEXT) TO anon, authenticated;

-- ── 9. Usernames, shares, referrals ───────────────────────────────────
CREATE OR REPLACE FUNCTION public.username_available(p_username TEXT) RETURNS BOOLEAN
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT lower(btrim(p_username)) ~ '^[a-z0-9][a-z0-9_]{1,22}[a-z0-9]$'
     AND NOT public._is_reserved_username(lower(btrim(p_username)))
     AND NOT EXISTS (SELECT 1 FROM user_profiles WHERE username = lower(btrim(p_username)) AND id IS DISTINCT FROM auth.uid());
$$;
REVOKE ALL ON FUNCTION public.username_available(TEXT) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.username_available(TEXT) TO authenticated;

CREATE OR REPLACE FUNCTION public.record_share(p_kind TEXT, p_ref TEXT, p_channel TEXT) RETURNS VOID
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF auth.uid() IS NULL THEN RETURN; END IF;
  IF p_kind NOT IN ('certificate', 'badge', 'profile', 'course')
     OR p_channel NOT IN ('linkedin', 'linkedin-cert', 'x', 'facebook', 'whatsapp', 'email', 'copy', 'download', 'native') THEN RETURN; END IF;
  IF (SELECT COUNT(*) FROM learn_shares WHERE user_id = auth.uid() AND created_at > NOW() - INTERVAL '1 hour') >= 30 THEN RETURN; END IF;
  INSERT INTO learn_shares (user_id, kind, ref, channel) VALUES (auth.uid(), p_kind, left(p_ref, 80), p_channel);
END;
$$;
REVOKE ALL ON FUNCTION public.record_share(TEXT, TEXT, TEXT) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.record_share(TEXT, TEXT, TEXT) TO authenticated;

CREATE OR REPLACE FUNCTION public.claim_referral(p_username TEXT) RETURNS BOOLEAN
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE v_uid UUID := auth.uid(); v_ref UUID;
BEGIN
  IF v_uid IS NULL THEN RETURN FALSE; END IF;
  SELECT id INTO v_ref FROM user_profiles WHERE username = lower(btrim(p_username));
  IF v_ref IS NULL OR v_ref = v_uid THEN RETURN FALSE; END IF;
  -- only new accounts, and only once
  IF (SELECT created_at FROM auth.users WHERE id = v_uid) < NOW() - INTERVAL '14 days' THEN RETURN FALSE; END IF;
  UPDATE user_profiles SET referred_by = v_ref WHERE id = v_uid AND referred_by IS NULL;
  RETURN FOUND;
END;
$$;
REVOKE ALL ON FUNCTION public.claim_referral(TEXT) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.claim_referral(TEXT) TO authenticated;

-- ── 10. Profile photos (Supabase Storage) ─────────────────────────────
DO $do$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_namespace WHERE nspname = 'storage') THEN
    INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
    VALUES ('avatars', 'avatars', TRUE, 2097152, ARRAY['image/webp', 'image/png', 'image/jpeg'])
    ON CONFLICT (id) DO UPDATE SET public = TRUE, file_size_limit = 2097152, allowed_mime_types = ARRAY['image/webp', 'image/png', 'image/jpeg'];

    DROP POLICY IF EXISTS "avatars: read own"   ON storage.objects;
    DROP POLICY IF EXISTS "avatars: upload own" ON storage.objects;
    DROP POLICY IF EXISTS "avatars: update own" ON storage.objects;
    DROP POLICY IF EXISTS "avatars: delete own" ON storage.objects;
    CREATE POLICY "avatars: read own" ON storage.objects FOR SELECT TO authenticated
      USING (bucket_id = 'avatars' AND (storage.foldername(name))[1] = (SELECT auth.uid())::TEXT);
    CREATE POLICY "avatars: upload own" ON storage.objects FOR INSERT TO authenticated
      WITH CHECK (bucket_id = 'avatars' AND (storage.foldername(name))[1] = (SELECT auth.uid())::TEXT);
    CREATE POLICY "avatars: update own" ON storage.objects FOR UPDATE TO authenticated
      USING (bucket_id = 'avatars' AND (storage.foldername(name))[1] = (SELECT auth.uid())::TEXT);
    CREATE POLICY "avatars: delete own" ON storage.objects FOR DELETE TO authenticated
      USING (bucket_id = 'avatars' AND (storage.foldername(name))[1] = (SELECT auth.uid())::TEXT);
  END IF;
END
$do$;
