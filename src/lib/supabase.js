import { createClient } from '@supabase/supabase-js';

const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL ||
  'https://guzrmkqqgxljwxbfngxc.supabase.co';
const supabaseAnonKey =
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  'sb_publishable_EdM4jPOs5IHFwjj18yEJcQ_gmvtVBeS';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
