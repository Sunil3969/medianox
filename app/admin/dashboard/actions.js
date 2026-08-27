"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function setReviewStatus(id, status) {
  const supabase = createClient();

  const { error } = await supabase
    .from("reviews")
    .update({
      status,
      approved_at: status === "approved" ? new Date().toISOString() : null,
    })
    .eq("id", id);

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/admin/dashboard");
  revalidatePath("/reviews");
  revalidatePath("/");
  return { success: true };
}

export async function signOutAdmin() {
  const supabase = createClient();
  await supabase.auth.signOut();
}
