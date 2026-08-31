import { createClient } from "@supabase/supabase-js";
import type { ConnectionFormData, ContactFormData } from "@/types";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

// Safely instantiate Supabase client only if credentials exist
export const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;

export async function submitConnectionRequest(data: ConnectionFormData) {
  if (!supabase) {
    // Graceful offline demonstration mode
    console.info("[DhakaNet Demo] Connection request simulated:", data);
    // Simulate brief network delay
    await new Promise((res) => setTimeout(res, 800));
    return { success: true, isDemo: true, data };
  }

  try {
    const { data: result, error } = await supabase
      .from("connection_requests")
      .insert([
        {
          full_name: data.fullName,
          phone: data.phone,
          email: data.email,
          city: data.city,
          area: data.area,
          package_id: data.packageId,
          full_address: data.fullAddress,
          note: data.note || null,
          created_at: new Date().toISOString(),
        },
      ])
      .select();

    if (error) throw error;
    return { success: true, isDemo: false, data: result };
  } catch (err: unknown) {
    console.error("Supabase insert error:", err);
    return {
      success: false,
      error: err instanceof Error ? err.message : "Failed to submit request",
    };
  }
}

export async function submitContactMessage(data: ContactFormData) {
  if (!supabase) {
    // Graceful offline demonstration mode
    console.info("[DhakaNet Demo] Contact message simulated:", data);
    await new Promise((res) => setTimeout(res, 800));
    return { success: true, isDemo: true, data };
  }

  try {
    const { data: result, error } = await supabase
      .from("contact_messages")
      .insert([
        {
          name: data.name,
          phone: data.phone,
          email: data.email,
          subject: data.subject,
          message: data.message,
          created_at: new Date().toISOString(),
        },
      ])
      .select();

    if (error) throw error;
    return { success: true, isDemo: false, data: result };
  } catch (err: unknown) {
    console.error("Supabase contact insert error:", err);
    return {
      success: false,
      error: err instanceof Error ? err.message : "Failed to submit message",
    };
  }
}
