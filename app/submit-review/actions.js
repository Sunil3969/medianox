"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function submitReview(formData) {
  const supabase = createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "You need to sign in first." };
  }

  const server_name = formData.get("server_name")?.toString().trim();
  const review_text = formData.get("review_text")?.toString().trim();
  const rating = Number(formData.get("rating"));

  if (!server_name || !review_text || !rating) {
    return { error: "Please fill out every field." };
  }

  const { error } = await supabase.from("reviews").insert({
    reviewer_email: user.email,
    server_name,
    review_text,
    rating,
  });

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/reviews");
  revalidatePath("/");
  return { success: true };
}
