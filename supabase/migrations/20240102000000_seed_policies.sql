-- Allow anon inserts for places and events (seed script + admin)
-- In production, you'd restrict this to service_role only
CREATE POLICY "Allow insert for places" ON places FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow insert for events" ON events FOR INSERT WITH CHECK (true);
