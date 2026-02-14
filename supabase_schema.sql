-- Create a table for storing resumes
create table resumes (
  user_id uuid references auth.users not null primary key,
  data jsonb not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Set up Row Level Security (RLS)
alter table resumes enable row level security;

-- Policy: Users can only view their own resume
create policy "Users can view own resume" 
  on resumes for select 
  using (auth.uid() = user_id);

-- Policy: Users can insert/update their own resume
create policy "Users can update own resume" 
  on resumes for insert 
  with check (auth.uid() = user_id);

create policy "Users can update own resume header"
  on resumes for update
  using (auth.uid() = user_id);
