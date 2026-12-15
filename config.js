/*
  Backend connection (Supabase → Project Settings → API Keys).

  Leave both values empty  → DEMO MODE: menu-data.js + this browser only.
  Filled in                → LIVE MODE: menu and orders in the database, live on every phone.

  The anon key is meant to be public. The database rules in supabase/schema.sql
  decide what it can do: guests can read the menu and place orders through
  checked functions, nothing else. Never put the service_role key here.
*/
window.QRMENU_CONFIG = {
  supabaseUrl: "https://glbwaxgzukhxgnvdhnnr.supabase.co",
  supabaseAnonKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdsYndheGd6dWtoeGdudmRobm5yIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTczMTk4OTcsImV4cCI6MjExMjg5NTg5N30.V152fUWLJd488VHprI4eKBjHifpysVkPHzLa9tMfyxM"
};
