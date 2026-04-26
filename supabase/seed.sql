-- Seed data for local development.
-- These match the mock data in lib/mockData.ts so screens look identical.

-- Note: In local dev, auth.users are created via the Supabase dashboard or CLI.
-- The on_auth_user_created trigger auto-creates profiles.
-- This seed creates profiles directly for convenience.

insert into profiles (id, display_name, avatar_uri, location, age, neighborhood, role, is_admin) values
  ('00000000-0000-0000-0000-000000000001', 'Ashish Huddar', 'https://i.pravatar.cc/120?img=68', 'Brooklyn', null, null, null, true),
  ('00000000-0000-0000-0000-000000000002', 'Maya Chen', 'https://i.pravatar.cc/80?img=47', 'Brooklyn', null, 'Bushwick', null, false),
  ('00000000-0000-0000-0000-000000000003', 'Jordan Ahmed', 'https://i.pravatar.cc/80?img=11', 'Brooklyn', 23, 'Brooklyn', 'designer', false),
  ('00000000-0000-0000-0000-000000000004', 'Priya Patel', 'https://i.pravatar.cc/80?img=32', 'Queens', 32, 'Queens', 'writer', false),
  ('00000000-0000-0000-0000-000000000005', 'Sam Chen', 'https://i.pravatar.cc/80?img=52', 'Manhattan', 28, 'Manhattan', 'engineer', false),
  ('00000000-0000-0000-0000-000000000006', 'Tasha Williams', 'https://i.pravatar.cc/80?img=5', 'Brooklyn', 26, 'Bushwick', 'photographer', false)
on conflict (id) do nothing;

insert into meetups (id, host_id, title, description, location_text, starts_at, hero_uri, requires_approval, max_guests) values
  ('00000000-0000-0000-0000-000000000101', '00000000-0000-0000-0000-000000000002', 'Rooftop Jazz & Dumplings',
   'Join us for a relaxed evening of live jazz on a cozy Bushwick rooftop, complete with hand-pulled dumplings from Hao Noodle and good company.',
   'Bushwick, Brooklyn', now() + interval '3 hours',
   'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&q=80', true, 20),
  ('00000000-0000-0000-0000-000000000102', '00000000-0000-0000-0000-000000000003', 'Hike in the Hills',
   'Morning trail walk through Prospect Park followed by coffee at the boathouse.',
   'Prospect Park', now() + interval '1 day',
   'https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&q=80', false, 15),
  ('00000000-0000-0000-0000-000000000103', '00000000-0000-0000-0000-000000000004', 'Late Night Ramen Crawl',
   'Hit 3 ramen spots in the East Village. We start at Ippudo and end wherever the night takes us.',
   'East Village', now() + interval '3 days',
   'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800&q=80', true, 12),
  ('00000000-0000-0000-0000-000000000104', '00000000-0000-0000-0000-000000000005', 'Board Game Night',
   'Settlers of Catan tournament at my place. BYOB. Beginners welcome!',
   'Williamsburg', now() + interval '4 days',
   'https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?w=800&q=80', false, 6)
on conflict (id) do nothing;

insert into meetup_memberships (meetup_id, user_id, status, message, bringing_guest) values
  ('00000000-0000-0000-0000-000000000101', '00000000-0000-0000-0000-000000000003', 'pending', 'I love live jazz and need more spontaneous Thursday nights.', false),
  ('00000000-0000-0000-0000-000000000101', '00000000-0000-0000-0000-000000000004', 'pending', 'New to the city and trying to meet creative people. Would love to come!', true),
  ('00000000-0000-0000-0000-000000000101', '00000000-0000-0000-0000-000000000005', 'pending', 'Heard about this through a friend. The dumplings sealed the deal.', false),
  ('00000000-0000-0000-0000-000000000101', '00000000-0000-0000-0000-000000000006', 'approved', 'I live right around the corner. Would love to swing by!', false)
on conflict (meetup_id, user_id) do nothing;

insert into notifications (recipient_user_id, actor_user_id, meetup_id, type, message, unread, created_at) values
  ('00000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-000000000101', 'approved', 'Maya approved your request to Rooftop Jazz & Dumplings', true, now() - interval '2 minutes'),
  ('00000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000003', null, 'new_meetup', 'Jordan started a new impromptu: Morning Run + Coffee — Tomorrow 7AM', true, now() - interval '1 hour'),
  ('00000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000004', '00000000-0000-0000-0000-000000000103', 'note', 'Priya left a note on Late Night Ramen Crawl', false, now() - interval '3 hours'),
  ('00000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000005', '00000000-0000-0000-0000-000000000101', 'you_approved', 'You approved Sam Chen for Rooftop Jazz', false, now() - interval '5 hours'),
  ('00000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000006', '00000000-0000-0000-0000-000000000104', 'rsvp', 'Tasha RSVPed to Board Game Night', false, now() - interval '1 day');
