-- Impromptu initial schema
-- Run against your Supabase project via the SQL editor or `supabase db push`.

-- Enums
create type meetup_membership_status as enum ('pending', 'approved', 'declined');
create type notification_type as enum ('approved', 'new_meetup', 'note', 'you_approved', 'rsvp');

-- Profiles (extends auth.users)
create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null,
  avatar_uri text,
  location text,
  age int,
  neighborhood text,
  role text,
  is_admin boolean not null default false,
  rating numeric(2,1),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Meetups
create table meetups (
  id uuid primary key default gen_random_uuid(),
  host_id uuid not null references profiles(id),
  title text not null,
  description text not null,
  location_text text not null,
  starts_at timestamptz not null,
  hero_uri text,
  requires_approval boolean not null default false,
  max_guests int not null default 20,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Meetup memberships (join requests + attendees in one table)
create table meetup_memberships (
  id uuid primary key default gen_random_uuid(),
  meetup_id uuid not null references meetups(id) on delete cascade,
  user_id uuid not null references profiles(id) on delete cascade,
  status meetup_membership_status not null default 'pending',
  message text,
  bringing_guest boolean not null default false,
  created_at timestamptz not null default now(),
  responded_at timestamptz,
  responded_by uuid references profiles(id),
  unique(meetup_id, user_id)
);

-- Notifications
create table notifications (
  id uuid primary key default gen_random_uuid(),
  recipient_user_id uuid not null references profiles(id) on delete cascade,
  actor_user_id uuid references profiles(id) on delete set null,
  meetup_id uuid references meetups(id) on delete cascade,
  type notification_type not null,
  message text not null,
  unread boolean not null default true,
  created_at timestamptz not null default now()
);

-- Indexes
create index idx_meetups_starts_at on meetups(starts_at);
create index idx_meetups_host_id on meetups(host_id);
create index idx_memberships_meetup_status on meetup_memberships(meetup_id, status);
create index idx_memberships_user_id on meetup_memberships(user_id);
create index idx_notifications_recipient on notifications(recipient_user_id, created_at desc);

-- Auto-create a profile row when a new user signs up
create or replace function handle_new_user()
returns trigger as $$
begin
  insert into profiles (id, display_name, avatar_uri)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', new.email, 'User'),
    new.raw_user_meta_data->>'avatar_url'
  );
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function handle_new_user();

-- Row Level Security
alter table profiles enable row level security;
alter table meetups enable row level security;
alter table meetup_memberships enable row level security;
alter table notifications enable row level security;

-- Profiles: anyone authenticated can read, users can update their own
create policy "Profiles are viewable by authenticated users"
  on profiles for select to authenticated using (true);

create policy "Users can update own profile"
  on profiles for update to authenticated using (auth.uid() = id);

-- Meetups: anyone authenticated can read, authenticated users can insert
create policy "Meetups are viewable by authenticated users"
  on meetups for select to authenticated using (true);

create policy "Authenticated users can create meetups"
  on meetups for insert to authenticated with check (auth.uid() = host_id);

create policy "Hosts can update own meetups"
  on meetups for update to authenticated using (auth.uid() = host_id);

create policy "Hosts can delete own meetups"
  on meetups for delete to authenticated using (auth.uid() = host_id);

-- Meetup memberships: authenticated read, users insert for self, host can update
create policy "Memberships are viewable by authenticated users"
  on meetup_memberships for select to authenticated using (true);

create policy "Users can request to join"
  on meetup_memberships for insert to authenticated
  with check (auth.uid() = user_id);

create policy "Hosts can update membership status"
  on meetup_memberships for update to authenticated
  using (
    exists (
      select 1 from meetups
      where meetups.id = meetup_memberships.meetup_id
        and meetups.host_id = auth.uid()
    )
  );

-- Notifications: users can read/update their own
create policy "Users can view own notifications"
  on notifications for select to authenticated
  using (auth.uid() = recipient_user_id);

create policy "Users can mark own notifications read"
  on notifications for update to authenticated
  using (auth.uid() = recipient_user_id);

create policy "Authenticated users can insert notifications"
  on notifications for insert to authenticated
  with check (true);
