-- Allow trainers/admins to manage sessions for athletes they oversee

CREATE POLICY "Trainer inserts athlete sessions"
ON public.sessions FOR INSERT
WITH CHECK (
  EXISTS (
    SELECT 1 FROM public.trainer_athletes
    WHERE trainer_id = auth.uid() AND athlete_id = user_id
  )
);

CREATE POLICY "Admin inserts athlete sessions"
ON public.sessions FOR INSERT
WITH CHECK (
  EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role = 'admin'
  )
  AND user_id <> auth.uid()
);

CREATE POLICY "Trainer deletes athlete sessions"
ON public.sessions FOR DELETE
USING (
  EXISTS (
    SELECT 1 FROM public.trainer_athletes
    WHERE trainer_id = auth.uid() AND athlete_id = sessions.user_id
  )
);

CREATE POLICY "Admin deletes athlete sessions"
ON public.sessions FOR DELETE
USING (
  EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role = 'admin'
  )
  AND user_id <> auth.uid()
);
