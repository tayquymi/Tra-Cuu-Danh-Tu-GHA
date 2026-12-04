const SUPABASE_URL = "https://piqxnmhjlkdjpwcejloa.supabase.com";
const SUPABASE_ANON_KEY = "sb_publishable_O0h-e7c19x7SqCFzL-GMkg_j3jvU7q8";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY
);
