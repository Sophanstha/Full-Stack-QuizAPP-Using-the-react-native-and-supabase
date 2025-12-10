import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://kbvvnkzytfjvgrxzphdm.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtidnZua3p5dGZqdmdyeHpwaGRtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE1NzE2NjQsImV4cCI6MjA3NzE0NzY2NH0.sUXfyti5OCtwWVrzkA9zmI64V0nv5kEJy6-HJQkAC0Q";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
