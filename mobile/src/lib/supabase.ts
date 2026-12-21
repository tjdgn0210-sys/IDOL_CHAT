import { createClient } from '@supabase/supabase-js';

// 서버 연결 (주소와 키는 .env 파일에 적습니다)
export const supabase = createClient(
  process.env.EXPO_PUBLIC_SUPABASE_URL ?? '',
  process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY ?? ''
);
