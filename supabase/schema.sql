-- IDOL_CHAT 데이터베이스 설계 (초안)
-- Supabase > SQL Editor 에 붙여넣고 실행하세요.

-- 회원
create table if not exists profiles (
  id uuid primary key references auth.users on delete cascade,
  nickname text not null default '익명',
  role text not null default 'fan' check (role in ('fan', 'artist', 'admin')),
  avatar_url text,
  created_at timestamptz not null default now()
);

-- 아티스트
create table if not exists artists (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references profiles(id),
  name text not null,
  description text,
  image_url text,
  created_at timestamptz not null default now()
);

-- 구독
create table if not exists subscriptions (
  user_id uuid not null references profiles(id) on delete cascade,
  artist_id uuid not null references artists(id) on delete cascade,
  started_at timestamptz not null default now(),
  expires_at timestamptz,
  primary key (user_id, artist_id)
);

-- 메시지
create table if not exists messages (
  id uuid primary key default gen_random_uuid(),
  artist_id uuid not null references artists(id) on delete cascade,
  sender_id uuid not null references profiles(id),
  kind text not null check (kind in ('artist_post', 'fan_reply')),
  content text,
  image_url text,
  created_at timestamptz not null default now()
);

create index if not exists messages_artist_time on messages (artist_id, created_at);

-- 보안 규칙 (RLS)
alter table profiles enable row level security;
alter table artists enable row level security;
alter table subscriptions enable row level security;
alter table messages enable row level security;

create policy "프로필 누구나 보기" on profiles for select using (true);
create policy "내 프로필만 수정" on profiles for update using (auth.uid() = id);

create policy "아티스트 목록 누구나 보기" on artists for select using (true);

create policy "내 구독만 보기" on subscriptions for select using (auth.uid() = user_id);
create policy "내가 구독하기" on subscriptions for insert with check (auth.uid() = user_id);

create policy "구독한 방 메시지 보기" on messages for select using (
  exists (select 1 from subscriptions s where s.artist_id = messages.artist_id and s.user_id = auth.uid())
  or exists (select 1 from artists a where a.id = messages.artist_id and a.profile_id = auth.uid())
);
create policy "구독한 방에 답장 쓰기" on messages for insert with check (
  sender_id = auth.uid() and (
    exists (select 1 from subscriptions s where s.artist_id = messages.artist_id and s.user_id = auth.uid())
    or exists (select 1 from artists a where a.id = messages.artist_id and a.profile_id = auth.uid())
  )
);
