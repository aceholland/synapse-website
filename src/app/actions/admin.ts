"use server";

import { getSupabaseAdmin } from "@/lib/supabase";

export interface RegistrationRecord {
  id: string;
  created_at: string;
  event_id: string;
  lead_name: string;
  lead_email: string;
  lead_phone: string;
  is_team: boolean;
  team_name: string | null;
  teammates: { name: string; email: string; phone: string }[];
  pitch_deck_url: string | null;
}

export async function fetchRegistrations(password: string): Promise<RegistrationRecord[]> {
  const adminPassword = process.env.ADMIN_PASSWORD || "admin123";

  if (password !== adminPassword) {
    throw new Error("Invalid administrative password");
  }

  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from("registrations")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Supabase admin fetch error:", error);
    throw new Error(error.message || "Failed to retrieve registration records from Supabase");
  }

  return (data || []) as RegistrationRecord[];
}
