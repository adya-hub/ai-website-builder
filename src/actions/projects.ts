"use server";

import { supabase } from "@/lib/supabase";
import { revalidatePath } from "next/cache";

export async function saveProject(data: {
  name: string;
  html_code: string;
  thumbnail_emoji: string;
}) {
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) {
    throw new Error("You must be logged in to save projects.");
  }

  const { data: project, error } = await supabase
    .from("projects")
    .upsert({
      user_id: user.id,
      name: data.name,
      html_code: data.html_code,
      thumbnail_emoji: data.thumbnail_emoji,
      updated_at: new Date().toISOString(),
    })
    .select()
    .single();

  if (error) {
    console.error("Save Error:", error);
    throw new Error(error.message);
  }

  revalidatePath("/dashboard");
  return project;
}

export async function getProjects() {
  const { data: projects, error } = await supabase
    .from("projects")
    .select("*")
    .order("updated_at", { ascending: false });

  if (error) {
    console.error("Fetch Error:", error);
    return [];
  }

  return projects;
}
