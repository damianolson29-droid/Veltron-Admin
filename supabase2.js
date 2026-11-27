
const SUPABASE_URL =
  "https://wshaawtihwvcykgtjmqx.supabase.co";

const SUPABASE_ANON_KEY =
  "sb_publishable_4W57euj_UkCrb3GfzG89-g_-eG7D1lp";

if (!window.supabase) {
  console.error("Supabase library did not load.");
} else {
  window.VELTRONSupabase = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY
  );

  console.log("Veltron admin Supabase client configured.");
}
