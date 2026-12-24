import { createClient } from "@supabase/supabase-js";

// Faqat serverda ishlatiladi (route handler). Kalit brauzerga chiqmaydi.
export function bazaMijozi() {
  const url = process.env.SUPABASE_URL;
  const kalit = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !kalit) {
    throw new Error("SUPABASE_URL yoki SUPABASE_SERVICE_ROLE_KEY sozlanmagan");
  }
  return createClient(url, kalit, { auth: { persistSession: false } });
}
