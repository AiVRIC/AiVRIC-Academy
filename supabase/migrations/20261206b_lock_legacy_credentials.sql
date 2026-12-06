-- ══════════════════════════════════════════════════════════════════════
-- AiVRIC Academy — lock down the legacy credential tables
--
-- Run once in Supabase Dashboard → SQL Editor. Safe to re-run.
--
-- Before this, any signed-in user could insert or edit rows in user_badges and
-- certifications (the policies allowed FOR ALL / INSERT on their own user_id),
-- and verify_credential() treats every row there as valid. So anyone with the
-- browser console could mint a credential that verify.html confirms.
--
-- After this:
--   * learners can still READ their own badges and certifications (the legacy
--     certificate.html keeps working, and existing credentials still verify);
--   * nobody can create, change or delete them from the client — only the
--     service role / SQL editor can;
--   * the two summary views no longer bypass row-level security. They ran with
--     the owner's rights, so anyone (even signed out) could read every user's
--     course progress and badge counts. This is the "Security Definer View"
--     finding in Supabase's Security Advisor.
--
-- New certificates come from issue_learn_certificate() (learner accounts migration),
-- which scores answers on the server.
-- ══════════════════════════════════════════════════════════════════════

-- ── 1. user_badges: read-only for learners ────────────────────────────
DROP POLICY IF EXISTS "Users can manage their own badges" ON public.user_badges;
DROP POLICY IF EXISTS "Users can read their own badges"   ON public.user_badges;
CREATE POLICY "Users can read their own badges" ON public.user_badges FOR SELECT
  TO authenticated USING ((SELECT auth.uid()) = user_id);

REVOKE INSERT, UPDATE, DELETE, TRUNCATE ON public.user_badges FROM anon, authenticated;

-- ── 2. certifications: read-only for learners ─────────────────────────
DROP POLICY IF EXISTS "Users can insert their own certifications" ON public.certifications;
DROP POLICY IF EXISTS "Users can read their own certifications"   ON public.certifications;
CREATE POLICY "Users can read their own certifications" ON public.certifications FOR SELECT
  TO authenticated USING ((SELECT auth.uid()) = user_id);

REVOKE INSERT, UPDATE, DELETE, TRUNCATE ON public.certifications FROM anon, authenticated;

-- ── 3. The summary views obey row-level security ──────────────────────
-- security_invoker makes a view check the caller's permissions (Postgres 15+).
ALTER VIEW public.user_course_summary SET (security_invoker = true);
ALTER VIEW public.user_badge_summary  SET (security_invoker = true);

-- Nobody needs these views directly; the dashboard used the get_my_* functions.
REVOKE ALL ON public.user_course_summary FROM anon;
REVOKE ALL ON public.user_badge_summary  FROM anon;

-- The get_my_* helpers already filter to auth.uid(); pin their search_path
-- (Security Advisor: "function search path mutable").
ALTER FUNCTION public.get_my_course_summary() SET search_path = public;
ALTER FUNCTION public.get_my_badge_summary()  SET search_path = public;
ALTER FUNCTION public.handle_new_user()       SET search_path = public;
REVOKE EXECUTE ON FUNCTION public.get_my_course_summary() FROM anon;
REVOKE EXECUTE ON FUNCTION public.get_my_badge_summary()  FROM anon;

-- ── 4. Audit: credentials issued after the legacy course pages retired ─
-- The legacy courses stopped issuing credentials when they were replaced on
-- 2026-11-11, so rows created after that date did not come from a course page.
-- Review them, and delete any you don't recognise (run as the SQL editor):
--
--   SELECT 'badge' AS kind, credential_id, course_title, learner_name, earned_at AS issued_at
--     FROM public.user_badges     WHERE earned_at >= '2026-11-11'
--   UNION ALL
--   SELECT 'cert', credential_id, course_title, learner_name, issued_at
--     FROM public.certifications  WHERE issued_at >= '2026-11-11'
--   ORDER BY issued_at DESC;
