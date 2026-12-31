-- Add Chiricahua National Park as the 64th US national park.
-- Apply AFTER merge. Do not run this against production from a review branch.
--
-- Production (after merge, owner-applied):
--   npx wrangler d1 execute national-parks --remote --file=data/migrate-chiricahua-national-park.sql
--
-- Local preview:
--   npx wrangler d1 execute national-parks --local --file=data/migrate-chiricahua-national-park.sql
--
-- Sources:
--   Redesignation: Chiricahua National Park Act, Public Law 119-133, signed 2026-10-20
--   Acreage: NPS park statistics, 12,025 acres
--   Visitation: NPS FAQ / IRMA, 70,406 recreation visits in 2025
--   Fees: NPS fees page, no entrance fee
--   Coordinates: NPS weather page visitor-center station
--   Camping, accessibility, pets, weather, wildlife, directions: NPS Chiricahua pages

INSERT INTO parks (
  name, slug, state, states, region, latitude, longitude, established, size_acres,
  annual_visitors, entrance_fee, reservation_required, difficulty, nps_url, nps_code,
  photo_url, features, description, weather_notes, best_seasons, things_to_do,
  wildlife, insider_tips, nearest_airports, gateway_cities, verified
)
SELECT
  'Chiricahua',
  'chiricahua',
  'Arizona',
  '["Arizona"]',
  'west',
  32.0101,
  -109.3568,
  '2026-10-20',
  12025,
  70406,
  0,
  0,
  'moderate',
  'https://www.nps.gov/chir/',
  'chir',
  '/images/parks/chiricahua.jpg',
  '{"camping": true, "lodging": false, "rv_facilities": true, "wheelchair_accessible": true, "dog_friendly": false}',
  'Chiricahua National Park protects a sky-island landscape in southeastern Arizona near Willcox, where desert, grassland, and forest meet in the Chiricahua Mountains. Towering rhyolite spires and balanced rocks formed after a volcanic eruption about 27 million years ago. President Calvin Coolidge established Chiricahua National Monument by presidential proclamation on April 18, 1924. Congress redesignated it Chiricahua National Park when the Chiricahua National Park Act was signed on October 20, 2026. The park covers 12,025 acres, the same boundary as the former monument, and is the homeland of the Chiricahua Apache. Visitors come for the 8-mile scenic drive to Massai Point, 17 miles of trails, Faraway Ranch Historic District, birding, wildlife viewing, and dark-sky stargazing.',
  'The park sits high in the Chiricahua Mountains, from about 5,124 feet at the entrance to 7,310 feet on Sugarloaf Mountain. Summer highs are often in the 80s and 90s, cooler than nearby desert cities. Winter lows are often near or below freezing, and snow is possible from November through April. Summer monsoon storms from mid-June through September can bring lightning and flash flooding. Spring, especially March, is the busiest season. Dress in layers; higher trails can be 5-10 degrees cooler and windier than the visitor center.',
  '["spring", "fall"]',
  '["Drive the 8-mile scenic road to Massai Point", "Hike Echo Canyon, Heart of Rocks, and Sugarloaf trails", "Walk the accessible Bonita Creek Loop", "Visit Faraway Ranch Historic District", "Camp at Bonita Canyon Campground by reservation", "Watch wildlife and go birding", "Stargaze in the International Dark Sky Park"]',
  '["White-tailed deer", "Wild turkey", "White-nosed coati", "Black bear", "Bobcat", "Mountain lion", "Chiricahua fox squirrel", "Elegant trogon", "Banded rock rattlesnake", "Cactus wren"]',
  '["The scenic drive past the campground prohibits vehicles over 24 feet and all trailers.", "Bonita Canyon Campground is reservation only and limited to vehicles or trailers under 29 feet.", "March is the busiest month; arrive early for trailhead parking.", "Pets are not allowed on trails through the rock formations.", "Fuel, groceries, and charging are in Willcox or Sunizona, about 30-40 miles away.", "The park is pronounced CHEERY-cow-ah."]',
  '["TUS"]',
  '["Willcox", "Sunizona"]',
  1
WHERE NOT EXISTS (
  SELECT 1 FROM parks WHERE slug = 'chiricahua'
);

-- Fill content fields if a basic seed row already exists.
UPDATE parks
SET
  nps_code = 'chir',
  photo_url = '/images/parks/chiricahua.jpg',
  description = 'Chiricahua National Park protects a sky-island landscape in southeastern Arizona near Willcox, where desert, grassland, and forest meet in the Chiricahua Mountains. Towering rhyolite spires and balanced rocks formed after a volcanic eruption about 27 million years ago. President Calvin Coolidge established Chiricahua National Monument by presidential proclamation on April 18, 1924. Congress redesignated it Chiricahua National Park when the Chiricahua National Park Act was signed on October 20, 2026. The park covers 12,025 acres, the same boundary as the former monument, and is the homeland of the Chiricahua Apache. Visitors come for the 8-mile scenic drive to Massai Point, 17 miles of trails, Faraway Ranch Historic District, birding, wildlife viewing, and dark-sky stargazing.',
  weather_notes = 'The park sits high in the Chiricahua Mountains, from about 5,124 feet at the entrance to 7,310 feet on Sugarloaf Mountain. Summer highs are often in the 80s and 90s, cooler than nearby desert cities. Winter lows are often near or below freezing, and snow is possible from November through April. Summer monsoon storms from mid-June through September can bring lightning and flash flooding. Spring, especially March, is the busiest season. Dress in layers; higher trails can be 5-10 degrees cooler and windier than the visitor center.',
  best_seasons = '["spring", "fall"]',
  things_to_do = '["Drive the 8-mile scenic road to Massai Point", "Hike Echo Canyon, Heart of Rocks, and Sugarloaf trails", "Walk the accessible Bonita Creek Loop", "Visit Faraway Ranch Historic District", "Camp at Bonita Canyon Campground by reservation", "Watch wildlife and go birding", "Stargaze in the International Dark Sky Park"]',
  wildlife = '["White-tailed deer", "Wild turkey", "White-nosed coati", "Black bear", "Bobcat", "Mountain lion", "Chiricahua fox squirrel", "Elegant trogon", "Banded rock rattlesnake", "Cactus wren"]',
  insider_tips = '["The scenic drive past the campground prohibits vehicles over 24 feet and all trailers.", "Bonita Canyon Campground is reservation only and limited to vehicles or trailers under 29 feet.", "March is the busiest month; arrive early for trailhead parking.", "Pets are not allowed on trails through the rock formations.", "Fuel, groceries, and charging are in Willcox or Sunizona, about 30-40 miles away.", "The park is pronounced CHEERY-cow-ah."]',
  nearest_airports = '["TUS"]',
  gateway_cities = '["Willcox", "Sunizona"]',
  verified = 1,
  updated_at = CURRENT_TIMESTAMP
WHERE slug = 'chiricahua';

SELECT COUNT(*) AS total_parks FROM parks;
SELECT slug, name, state, nps_code, annual_visitors, entrance_fee, size_acres
FROM parks
WHERE slug = 'chiricahua';
