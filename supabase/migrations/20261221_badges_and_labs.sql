-- ══════════════════════════════════════════════════════════════════════
-- AiVRIC Learning — lab results in the account, and badges for the newer
-- courses, schools and labs
--
-- Run in Supabase → SQL Editor AFTER 20261207_learner_profiles.sql, and
-- BEFORE the site change that writes schools and labs into
-- supabase/learn-catalog.sql. Safe to re-run. Changes no learner data.
--
--   learn_courses       + school ('foundations', 'platform', 'sales-marketing'),
--                         kept up to date by supabase/learn-catalog.sql.
--   learn_labs          the lab catalog (slug, title, the score that counts as
--                         strong), kept up to date by supabase/learn-catalog.sql.
--                         No client access.
--   learn_lab_results   one row per learner per lab: best score, runs, when it
--                         was first finished and when the best was set. Learners
--                         read their own; writes only through record_lab_run().
--   learn_badge_defs    + nine badges (labs, privacy, AI assurance, and one per
--                         school), mirrored by assets/learn/badges.js.
--
--   record_lab_run(lab, pct, runs, at)  saves a finished run (keeps the best score
--                         and the most runs) and logs a learning day
--   _learner_stats()    + labs (done, strong, list) and certificates by school;
--                         XP adds 50 per lab finished and 25 per strong lab
--   award_badges()      + the nine new badges
--   get_public_profile()  shows labs only when the learner shows courses
-- ══════════════════════════════════════════════════════════════════════

-- ── 1. Schools on the course catalog ──────────────────────────────────
ALTER TABLE public.learn_courses ADD COLUMN IF NOT EXISTS school TEXT CHECK (char_length(school) <= 40);

UPDATE public.learn_courses c SET school = v.school
FROM (VALUES
  ('grc-management', 'foundations'), ('ai-governance', 'foundations'), ('security-operations', 'foundations'),
  ('devsecops', 'foundations'), ('data-privacy', 'foundations'), ('privacy-program', 'foundations'),
  ('information-management', 'foundations'), ('ai-auditing', 'foundations'),
  ('enterprise-vision', 'platform'), ('cloudsignals', 'platform'), ('riskops', 'platform'), ('client-vision', 'platform'),
  ('aisignals', 'platform'), ('enterprise-vision-admin', 'platform'), ('control-panel', 'platform'), ('aire', 'platform'),
  ('signals-layer', 'platform'),
  ('grc-buyer', 'sales-marketing'), ('pipeline', 'sales-marketing'), ('deal-cycle', 'sales-marketing'), ('selling-aivric', 'sales-marketing')
) AS v (course_slug, school)
WHERE c.course_slug = v.course_slug AND c.school IS DISTINCT FROM v.school;

-- ── 2. Labs ───────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.learn_labs (
  lab_slug    TEXT        PRIMARY KEY CHECK (char_length(lab_slug) <= 80),
  title       TEXT        NOT NULL,
  strong_pct  INTEGER     NOT NULL DEFAULT 85 CHECK (strong_pct BETWEEN 1 AND 100),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
ALTER TABLE public.learn_labs ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.learn_labs FROM anon, authenticated;
-- No policies on purpose: clients cannot read or write the lab catalog.

INSERT INTO public.learn_labs (lab_slug, title, strong_pct, updated_at) VALUES
  ('ir-ransomware', 'Ransomware at 02:14', 85, NOW()),
  ('bcdr-region-outage', 'The region goes dark', 85, NOW())
ON CONFLICT (lab_slug) DO UPDATE SET title = EXCLUDED.title, strong_pct = EXCLUDED.strong_pct, updated_at = NOW();

CREATE TABLE IF NOT EXISTS public.learn_lab_results (
  user_id             UUID        NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  lab_slug            TEXT        NOT NULL CHECK (char_length(lab_slug) <= 80),
  best_pct            INTEGER     NOT NULL CHECK (best_pct BETWEEN 0 AND 100),
  runs                INTEGER     NOT NULL DEFAULT 1 CHECK (runs BETWEEN 1 AND 1000),
  first_completed_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  best_at             TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, lab_slug)
);
ALTER TABLE public.learn_lab_results ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "learn_lab_results: read own" ON public.learn_lab_results;
CREATE POLICY "learn_lab_results: read own" ON public.learn_lab_results FOR SELECT
  TO authenticated USING ((SELECT auth.uid()) = user_id);
REVOKE INSERT, UPDATE, DELETE, TRUNCATE ON public.learn_lab_results FROM anon, authenticated;

-- A finished run. Lab scoring happens in the browser, like knowledge-check answers, so this keeps what it is told within
-- bounds: a known lab, a percentage, the best score and the most runs seen. p_at is when the run finished (a result
-- saved in the browser before the learner signed in is sent later); it is never in the future.
CREATE OR REPLACE FUNCTION public.record_lab_run(p_lab TEXT, p_pct INTEGER, p_runs INTEGER DEFAULT 1, p_at TIMESTAMPTZ DEFAULT NULL)
RETURNS public.learn_lab_results
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_uid UUID := auth.uid();
  v_at  TIMESTAMPTZ := LEAST(COALESCE(p_at, NOW()), NOW());
  r     public.learn_lab_results;
BEGIN
  IF v_uid IS NULL THEN RAISE EXCEPTION 'Sign in to save lab results.' USING ERRCODE = '28000'; END IF;
  IF NOT EXISTS (SELECT 1 FROM learn_labs WHERE lab_slug = p_lab) THEN
    RAISE EXCEPTION 'There is no lab called %.', p_lab USING ERRCODE = 'P0002';
  END IF;
  IF p_pct IS NULL OR p_pct < 0 OR p_pct > 100 THEN RAISE EXCEPTION 'A lab score is a percentage.' USING ERRCODE = '22023'; END IF;
  p_runs := LEAST(GREATEST(COALESCE(p_runs, 1), 1), 1000);

  INSERT INTO learn_lab_results AS x (user_id, lab_slug, best_pct, runs, first_completed_at, best_at, updated_at)
  VALUES (v_uid, p_lab, p_pct, p_runs, v_at, v_at, NOW())
  ON CONFLICT (user_id, lab_slug) DO UPDATE SET
    best_at            = CASE WHEN EXCLUDED.best_pct > x.best_pct THEN v_at ELSE x.best_at END,
    best_pct           = GREATEST(x.best_pct, EXCLUDED.best_pct),
    runs               = GREATEST(x.runs, EXCLUDED.runs),
    first_completed_at = LEAST(x.first_completed_at, v_at),
    updated_at         = NOW()
  RETURNING * INTO r;

  INSERT INTO learn_activity (user_id, day) VALUES (v_uid, (v_at AT TIME ZONE 'utc')::DATE) ON CONFLICT DO NOTHING;
  RETURN r;
END;
$$;
REVOKE ALL ON FUNCTION public.record_lab_run(TEXT, INTEGER, INTEGER, TIMESTAMPTZ) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.record_lab_run(TEXT, INTEGER, INTEGER, TIMESTAMPTZ) TO authenticated;

-- ── 3. New badges ─────────────────────────────────────────────────────
INSERT INTO public.learn_badge_defs (badge_id, title, xp, sort) VALUES
  ('first-drill',          'First Drill',           50, 18),
  ('incident-commander',   'Incident Commander',   100, 19),
  ('resilience-lead',      'Resilience Lead',      100, 20),
  ('tabletop-veteran',     'Tabletop Veteran',     150, 21),
  ('privacy-champion',     'Privacy Champion',      75, 22),
  ('ai-assurance',         'AI Assurance',          75, 23),
  ('revenue-ready',        'Revenue Ready',        150, 24),
  ('foundations-graduate', 'Foundations Graduate', 200, 25),
  ('platform-expert',      'Platform Expert',      200, 26)
ON CONFLICT (badge_id) DO UPDATE SET title = EXCLUDED.title, xp = EXCLUDED.xp, sort = EXCLUDED.sort;

-- ── 4. Stats (internal): + labs and certificates by school ────────────
-- XP: 10 per lesson, 2 per correct answer, 50 per finished course, 150 per certificate, 50 per lab finished,
-- 25 per lab at its strong score, plus badge XP. Level L starts at 50·L·(L−1) XP.
CREATE OR REPLACE FUNCTION public._learner_stats(p_uid UUID) RETURNS JSONB
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_courses JSONB; v_lessons INT; v_right INT; v_started INT; v_completed INT; v_certs INT; v_badge_xp INT;
  v_xp INT; v_level INT; v_cur INT := 0; v_best INT := 0; v_days JSONB; v_shares INT; v_refs INT; v_perfect INT;
  v_labs JSONB; v_labs_done INT; v_labs_strong INT; v_schools JSONB;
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

  -- labs: finished, at their strong score, and the list for the profile
  SELECT COUNT(*)::INT, COUNT(*) FILTER (WHERE r.best_pct >= l.strong_pct)::INT,
         COALESCE(jsonb_agg(jsonb_build_object('slug', l.lab_slug, 'title', l.title, 'best', r.best_pct, 'strong', r.best_pct >= l.strong_pct,
           'runs', r.runs, 'completed_at', r.first_completed_at, 'best_at', r.best_at) ORDER BY r.updated_at DESC), '[]'::JSONB)
    INTO v_labs_done, v_labs_strong, v_labs
    FROM learn_lab_results r JOIN learn_labs l USING (lab_slug) WHERE r.user_id = p_uid;

  -- certificates by school
  SELECT COALESCE(jsonb_object_agg(x.school, jsonb_build_object('certs', x.certs, 'total', x.total)), '{}'::JSONB) INTO v_schools
    FROM (SELECT c.school, COUNT(lc.credential_id)::INT AS certs, COUNT(*)::INT AS total
            FROM learn_courses c LEFT JOIN learn_certificates lc ON lc.course_slug = c.course_slug AND lc.user_id = p_uid
           WHERE c.certifiable AND c.school IS NOT NULL GROUP BY c.school) x;

  -- streaks: islands of consecutive learning days
  WITH d AS (SELECT day, day - (ROW_NUMBER() OVER (ORDER BY day))::INT AS grp FROM learn_activity WHERE user_id = p_uid),
       isl AS (SELECT MIN(day) AS s, MAX(day) AS e, COUNT(*)::INT AS n FROM d GROUP BY grp)
  SELECT COALESCE(MAX(n), 0),
         COALESCE(MAX(n) FILTER (WHERE e >= (NOW() AT TIME ZONE 'utc')::DATE - 1), 0)
    INTO v_best, v_cur FROM isl;

  SELECT COALESCE(jsonb_agg(day ORDER BY day), '[]'::JSONB) INTO v_days
    FROM learn_activity WHERE user_id = p_uid AND day > (NOW() AT TIME ZONE 'utc')::DATE - 182;

  v_xp := 10 * v_lessons + 2 * v_right + 50 * v_completed + 150 * v_certs + 50 * v_labs_done + 25 * v_labs_strong + v_badge_xp;
  v_level := FLOOR((1 + SQRT(1 + 8 * v_xp / 100.0)) / 2)::INT;

  RETURN jsonb_build_object(
    'xp', v_xp, 'level', v_level, 'level_floor', 50 * v_level * (v_level - 1), 'level_next', 50 * (v_level + 1) * v_level,
    'lessons_done', v_lessons, 'lessons_total', (SELECT COUNT(*) FROM learn_lessons), 'correct_answers', v_right,
    'courses_started', v_started, 'courses_completed', v_completed, 'courses_total', (SELECT COUNT(*) FROM learn_courses WHERE certifiable),
    'perfect_courses', v_perfect, 'certificates', v_certs, 'streak_current', v_cur, 'streak_best', v_best,
    'shares', v_shares, 'referrals', v_refs, 'activity', v_days, 'courses', v_courses,
    'labs_done', v_labs_done, 'labs_strong', v_labs_strong, 'labs_total', (SELECT COUNT(*) FROM learn_labs), 'labs', v_labs,
    'schools', v_schools);
END;
$$;
REVOKE ALL ON FUNCTION public._learner_stats(UUID) FROM PUBLIC, anon, authenticated;

-- ── 5. Award badges: + labs, privacy, AI assurance, schools ───────────
CREATE OR REPLACE FUNCTION public.award_badges()
RETURNS TABLE (badge_id TEXT, earned_at TIMESTAMPTZ)
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_uid UUID := auth.uid(); s JSONB; pr public.user_profiles; earned TEXT[] := '{}';
  certs TEXT[]; strong TEXT[]; sch TEXT; badge TEXT;
BEGIN
  IF v_uid IS NULL THEN RETURN; END IF;
  s := public._learner_stats(v_uid);
  SELECT ARRAY_AGG(course_slug) INTO certs FROM learn_certificates WHERE user_id = v_uid;
  certs := COALESCE(certs, '{}');
  SELECT ARRAY_AGG(r.lab_slug) INTO strong FROM learn_lab_results r JOIN learn_labs l USING (lab_slug)
   WHERE r.user_id = v_uid AND r.best_pct >= l.strong_pct;
  strong := COALESCE(strong, '{}');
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
  IF certs @> ARRAY['data-privacy', 'privacy-program'] THEN earned := array_append(earned, 'privacy-champion'); END IF;
  IF certs @> ARRAY['ai-governance', 'ai-auditing'] THEN earned := array_append(earned, 'ai-assurance'); END IF;
  -- one badge per school, for a certificate in every course it has
  FOREACH sch IN ARRAY ARRAY['foundations', 'platform', 'sales-marketing'] LOOP
    badge := CASE sch WHEN 'foundations' THEN 'foundations-graduate' WHEN 'platform' THEN 'platform-expert' ELSE 'revenue-ready' END;
    IF COALESCE((s->'schools'->sch->>'total')::INT, 0) > 0
       AND (s->'schools'->sch->>'certs')::INT >= (s->'schools'->sch->>'total')::INT THEN earned := array_append(earned, badge); END IF;
  END LOOP;
  IF (s->>'labs_done')::INT >= 1 THEN earned := array_append(earned, 'first-drill'); END IF;
  IF 'ir-ransomware' = ANY (strong) THEN earned := array_append(earned, 'incident-commander'); END IF;
  IF 'bcdr-region-outage' = ANY (strong) THEN earned := array_append(earned, 'resilience-lead'); END IF;
  IF (s->>'labs_total')::INT > 0 AND (s->>'labs_strong')::INT >= (s->>'labs_total')::INT THEN earned := array_append(earned, 'tabletop-veteran'); END IF;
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

-- ── 6. Public profiles: labs shown only with courses ──────────────────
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
    'stats', (s - 'courses' - 'shares' - 'referrals' - 'activity' - 'labs') ||
       jsonb_build_object('courses', CASE WHEN up.show_courses THEN
         (SELECT COALESCE(jsonb_agg(c - 'right' - 'questions' - 'last_active'), '[]'::JSONB) FROM jsonb_array_elements(s->'courses') c)
         ELSE '[]'::JSONB END,
       'labs', CASE WHEN up.show_courses THEN s->'labs' ELSE '[]'::JSONB END),
    'badges', public._learner_badges(up.id),
    'certificates', (SELECT COALESCE(jsonb_agg(c - 'name'), '[]'::JSONB) FROM jsonb_array_elements(public._learner_certificates(up.id)) c));
END;
$$;
GRANT EXECUTE ON FUNCTION public.get_public_profile(TEXT) TO anon, authenticated;
