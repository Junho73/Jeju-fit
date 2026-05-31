import { createClient } from '@supabase/supabase-js'

// TODO: 추후 사용자의 실제 Supabase URL과 Anon Key로 교체해야 합니다.
const supabaseUrl = 'https://YOUR_SUPABASE_URL.supabase.co'
const supabaseAnonKey = 'YOUR_SUPABASE_ANON_KEY'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
