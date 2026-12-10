// =============================================================================
// SUPABASE CONFIGURATION
// =============================================================================
// Replace the placeholder values below with your actual Supabase project
// credentials from:
//   Supabase Dashboard -> Project Settings -> API
//
// NOTE: The "anon" (publishable) key is safe to expose in frontend code
// because Row Level Security (RLS) policies in supabase/schema.sql protect
// all write operations and private tables (like contact_messages).
// NEVER put your "service_role" secret key in frontend code!
// =============================================================================

const SUPABASE_CONFIG = {
  // Supabase Project Base URL
  url: 'https://eqhrmitiwihemhhvfwng.supabase.co',

  // Supabase anon (publishable) key
  anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVxaHJtaXRpd2loZW1oaHZmd25nIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODMwNzU3MjIsImV4cCI6MjA5ODY1MTcyMn0.K4n8vt2gc3ff92J_UYKtGTsmi975sfGR_nF2SoXCcwg',

  // Public storage bucket for project images, avatars, and resume PDFs
  storageBucket: 'portfolio-assets',
};

window.SUPABASE_CONFIG = SUPABASE_CONFIG;
