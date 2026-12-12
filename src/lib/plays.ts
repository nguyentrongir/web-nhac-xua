"use server";

import { revalidatePath } from "next/cache";
import { getSupabase } from "./supabase";

export async function bumpPlay(slug: string) {
  const db = getSupabase();
  if (!db || !slug) return;
  const { error } = await db.rpc("bump_play", { post_slug: slug });
  if (error) return;
  revalidatePath("/", "layout");
}
