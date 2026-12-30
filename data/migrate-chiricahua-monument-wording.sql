-- Correct Chiricahua history copy: the monument was established by presidential
-- proclamation, not by Congress. Apply AFTER merge. Do not run this against
-- production from a review branch.
--
-- Production (after merge, owner-applied):
--   npx wrangler d1 execute national-parks --remote --file=data/migrate-chiricahua-monument-wording.sql
--
-- Sources:
--   NPS management page: President Calvin Coolidge designated Chiricahua
--   National Monument on April 18, 1924 (Proclamation No. 1692).
--   Public Law 119-133: the monument established by Presidential Proclamation
--   1692 was redesignated Chiricahua National Park; signed October 20, 2026.
--   NPS news release: Chiricahua National Park Act signed October 20, 2026.

UPDATE parks
SET
  description = 'Chiricahua National Park protects a sky-island landscape in southeastern Arizona near Willcox, where desert, grassland, and forest meet in the Chiricahua Mountains. Towering rhyolite spires and balanced rocks formed after a volcanic eruption about 27 million years ago. President Calvin Coolidge established Chiricahua National Monument by presidential proclamation on April 18, 1924. Congress redesignated it Chiricahua National Park when the Chiricahua National Park Act was signed on October 20, 2026. The park covers 12,025 acres, the same boundary as the former monument, and is the homeland of the Chiricahua Apache. Visitors come for the 8-mile scenic drive to Massai Point, 17 miles of trails, Faraway Ranch Historic District, birding, wildlife viewing, and dark-sky stargazing.',
  updated_at = CURRENT_TIMESTAMP
WHERE slug = 'chiricahua';

SELECT slug, description
FROM parks
WHERE slug = 'chiricahua';
