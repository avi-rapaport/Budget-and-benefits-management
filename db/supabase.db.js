import { createClient } from "@supabase/supabase-js";

export const sb = createClient(process.env.SUPA_URL, process.env.SUPA_KEY);
