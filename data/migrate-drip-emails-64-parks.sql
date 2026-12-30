-- Update drip email park counts from 63 to 64 after Chiricahua became the 64th park.
-- Apply AFTER merge. Do not run this against production from a review branch.
--
-- Production (after merge, owner-applied):
--   npx wrangler d1 execute national-parks --remote --file=data/migrate-drip-emails-64-parks.sql
--
-- These rows are served by workers/drip-sender from D1 table drip_emails.
-- Repo HTML under emails/drip/ is the source of truth for a full re-seed:
--   cd workers/drip-sender && node seed-emails.js
--
-- Targeted updates below keep Day 63 in email 10 unchanged.

UPDATE drip_emails
SET
  subject = 'Your 64 Parks Checklist Is Here',
  html = REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(html,
    'Subject: Your 63 Parks Checklist Is Here',
    'Subject: Your 64 Parks Checklist Is Here'),
    '<title>Your 63 Parks Checklist Is Here</title>',
    '<title>Your 64 Parks Checklist Is Here</title>'),
    'Your complete guide to all 63 US national parks starts now.',
    'Your complete guide to all 64 US national parks starts now.'),
    'Welcome! Your 63 Parks Checklist Is Ready',
    'Welcome! Your 64 Parks Checklist Is Ready'),
    'your <strong>63 Parks Checklist</strong> is ready',
    'your <strong>64 Parks Checklist</strong> is ready')
WHERE position = 1;

UPDATE drip_emails
SET html = REPLACE(REPLACE(html,
  'With 63 parks to choose from',
  'With 64 parks to choose from'),
  'See All 63 Parks',
  'See All 64 Parks')
WHERE position = 2;

UPDATE drip_emails
SET html = REPLACE(REPLACE(html,
  'Scratch-off maps, 63-park stickers, journals, and water bottles, all in one place.',
  'Scratch-off maps, park stickers, journals, and water bottles, all in one place.'),
  '<strong>63-park sticker packs:</strong> One sticker for every national park. Collect the parks you''ve been to on a water bottle, laptop, or journal.',
  '<strong>Park sticker packs:</strong> Collect the parks you''ve been to on a water bottle, laptop, or journal.')
WHERE position = 10;

UPDATE drip_emails
SET html = REPLACE(html,
  'But there are 63 national parks spread across 30 states',
  'But there are 64 national parks spread across 30 states')
WHERE position = 16;

UPDATE drip_emails
SET html = REPLACE(REPLACE(html,
  'quietly working toward all 63.',
  'quietly working toward all 64.'),
  'deep into the quest for all 63,',
  'deep into the quest for all 64,')
WHERE position = 18;

UPDATE drip_emails
SET html = REPLACE(html,
  'covers entrance fees at all 63 national parks',
  'covers entrance fees at all 64 national parks')
WHERE position = 22;

UPDATE drip_emails
SET html = REPLACE(REPLACE(REPLACE(html,
  'See all 63 parks on one interactive map.',
  'See all 64 parks on one interactive map.'),
  'All 63 Parks on One Interactive Map',
  'All 64 Parks on One Interactive Map'),
  'puts all 63 national parks on a single, zoomable map.',
  'puts all 64 national parks on a single, zoomable map.')
WHERE position = 29;

UPDATE drip_emails
SET html = REPLACE(html,
  'Explore All 63 Parks',
  'Explore All 64 Parks')
WHERE position = 30;
