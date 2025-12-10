import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://mereuxxknjufrblvtivx.supabase.co';
const SUPABASE_ANON_KEY ='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1lcmV1eHhrbmp1ZnJibHZ0aXZ4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQyMzU4MzcsImV4cCI6MjA3OTgxMTgzN30.qOxDL8Bd2fyBiXCZC045qWX72DXjuB87rEoxYv53Mso';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
