-- WayHome: Designated Driver App Schema
-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Custom enum types
create type user_role as enum ('owner', 'driver');
create type transmission_type as enum ('automatic', 'manual');
create type ride_status as enum ('pending', 'accepted', 'arrived', 'in_progress', 'completed', 'cancelled');

-- 1. profiles
create table profiles (
  id uuid references auth.users on delete cascade primary key,
  full_name text not null,
  phone text not null unique,
  role user_role not null,
  is_verified boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. vehicles
create table vehicles (
  id uuid default uuid_generate_v4() primary key,
  owner_id uuid not null references profiles(id) on delete cascade,
  make_model text not null,
  plate_number text not null unique,
  transmission transmission_type not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 3. rides
create table rides (
  id uuid default uuid_generate_v4() primary key,
  owner_id uuid not null references profiles(id) on delete cascade,
  driver_id uuid references profiles(id) on delete set null,
  vehicle_id uuid references vehicles(id) on delete set null,
  pickup_lat double precision not null,
  pickup_lng double precision not null,
  pickup_address text not null,
  dropoff_lat double precision not null,
  dropoff_lng double precision not null,
  dropoff_address text not null,
  fare_ngn integer not null check (fare_ngn >= 0),
  status ride_status not null default 'pending',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 4. driver_locations
create table driver_locations (
  driver_id uuid references profiles(id) on delete cascade primary key,
  lat double precision not null,
  lng double precision not null,
  updated_at timestamptz not null default now()
);

-- Indexes for common query patterns
create index idx_vehicles_owner_id on vehicles(owner_id);
create index idx_rides_owner_id on rides(owner_id);
create index idx_rides_driver_id on rides(driver_id);
create index idx_rides_vehicle_id on rides(vehicle_id);
create index idx_rides_status on rides(status);
create index idx_driver_locations_driver_id on driver_locations(driver_id);

-- Enable Row Level Security
alter table profiles enable row level security;
alter table vehicles enable row level security;
alter table rides enable row level security;
alter table driver_locations enable row level security;

-- RLS Policies: profiles
create policy "Users can view their own profile"
  on profiles for select
  using (auth.uid() = id);

create policy "Users can update their own profile"
  on profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

create policy "Users can insert their own profile"
  on profiles for insert
  with check (auth.uid() = id);

-- RLS Policies: vehicles
create policy "Owners can view their own vehicles"
  on vehicles for select
  using (auth.uid() = owner_id);

create policy "Owners can insert their own vehicles"
  on vehicles for insert
  with check (auth.uid() = owner_id);

create policy "Owners can update their own vehicles"
  on vehicles for update
  using (auth.uid() = owner_id)
  with check (auth.uid() = owner_id);

create policy "Owners can delete their own vehicles"
  on vehicles for delete
  using (auth.uid() = owner_id);

create policy "Drivers can view vehicles on their rides"
  on vehicles for select
  using (
    exists (
      select 1 from rides
      where rides.vehicle_id = vehicles.id
        and rides.driver_id = auth.uid()
    )
  );

-- RLS Policies: rides
create policy "Owners can view their own rides"
  on rides for select
  using (auth.uid() = owner_id);

create policy "Owners can insert their own rides"
  on rides for insert
  with check (auth.uid() = owner_id);

create policy "Owners can update their own rides"
  on rides for update
  using (auth.uid() = owner_id)
  with check (auth.uid() = owner_id);

create policy "Owners can delete their own pending rides"
  on rides for delete
  using (auth.uid() = owner_id and status = 'pending');

create policy "Drivers can view rides assigned to them"
  on rides for select
  using (auth.uid() = driver_id);

create policy "Drivers can accept assigned rides"
  on rides for update
  using (auth.uid() = driver_id)
  with check (
    auth.uid() = driver_id
    and status in ('accepted', 'arrived', 'in_progress', 'completed', 'cancelled')
  );

-- RLS Policies: driver_locations
create policy "Drivers can view their own location"
  on driver_locations for select
  using (auth.uid() = driver_id);

create policy "Drivers can insert their own location"
  on driver_locations for insert
  with check (auth.uid() = driver_id);

create policy "Drivers can update their own location"
  on driver_locations for update
  using (auth.uid() = driver_id)
  with check (auth.uid() = driver_id);

create policy "Anyone can view driver locations"
  on driver_locations for select
  using (true);

-- Trigger to auto-update updated_at on profiles
create trigger update_profiles_updated_at
  before update on profiles
  for each row
  execute function update_updated_at_column();

-- Trigger to auto-update updated_at on vehicles
create trigger update_vehicles_updated_at
  before update on vehicles
  for each row
  execute function update_updated_at_column();

-- Trigger to auto-update updated_at on rides
create trigger update_rides_updated_at
  before update on rides
  for each row
  execute function update_updated_at_column();
